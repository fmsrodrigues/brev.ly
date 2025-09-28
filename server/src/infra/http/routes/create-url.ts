import { createShortenedUrl } from "@/app/functions/create-shortened-url";
import { isRight, unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod/v4";
import { errorResponse } from "./error/error-reponse";

export const createUrlRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    "/urls",
    {
      schema: {
        summary: "Create a shortened url",
        tags: ["urls"],
        body: z.object({
          originalUrl: z.url(),
          shortenedUrl: z.string().min(1).regex(/^[a-zA-Z0-9]+$/),
        }),
        response: {
          201: z.object({
            data: z.object({
              url: z.object({
                id: z.string(),
                originalUrl: z.url(),
                shortenedUrl: z.string(),
                accessCount: z.number(),
                createdAt: z.date(),
              }),
            }),
            error: z.null()
          }).describe("Shortened url created"),
          400: errorResponse,
          500: errorResponse,
        },
      },
    },
    async (request, reply) => {
      const { originalUrl, shortenedUrl } = request.body;

      const result = await createShortenedUrl({
        originalUrl,
        shortenedUrl,
      });

      if (isRight(result)) {
        const urlRightResult = unwrapEither(result);

        return reply.status(201).send({
          data: {
            url: urlRightResult.url,
          },
          error: null
        });
      }

      const error = unwrapEither(result);

      switch (error.constructor.name) {
        case "InvalidShortenedUrl":
        case "EntityAlreadyExists":
          return reply.status(400).send({
            data: null,
            error: { message: "Invalid shortened url" }
          });
      }
    }
  );
};
