import { getByShortenedUrl } from "@/app/functions/get-by-shortened-url";
import { increaseShortenedUrlAccess } from "@/app/functions/increase-shortened-url-access";
import { isRight, unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod/v4";
import { errorResponse } from "./error/error-reponse";

export const getRedirectRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    "/urls/redirect/:shortenedUrl",
    {
      schema: {
        summary: "Get redirect url info by shortened url",
        tags: ["urls"],
        params: z.object({
          shortenedUrl: z.string()
        }),
        response: {
          200: z.object({
            data: z.object({
              url: z.object({
                id: z.string(),
                originalUrl: z.url(),
                shortenedUrl: z.string(),
                accessCount: z.number(),
                createdAt: z.date(),
              }),
            }),
            error: z.null(),
          }),
          404: errorResponse,
        },
      },
    },
    async (request, reply) => {
      const { shortenedUrl } = request.params;

      let result = await getByShortenedUrl({ url: shortenedUrl });

      if (isRight(result)) {
        const urlRightResult = unwrapEither(result);

        result = await increaseShortenedUrlAccess({ id: urlRightResult.url.id })

        if (isRight(result)) {
          let urlRightResult = unwrapEither(result);

          return reply.status(200).send({
            data: {
              url: urlRightResult.url
            },
            error: null
          });
        }
      }

      const error = unwrapEither(result);

      switch (error.constructor.name) {
        case "EntityNotFound":
          return reply.status(404).send({
            data: null,
            error: { message: error.message }
          });
      }
    }
  );
};
