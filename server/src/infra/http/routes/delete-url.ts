import { deleteShortenedUrl } from "@/app/functions/delete-shortened-url";
import { isRight, unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod/v4";
import { errorResponse } from "./error/error-reponse";

export const deleteUrlRoute: FastifyPluginAsyncZod = async server => {
  server.delete(
    "/urls/:id",
    {
      schema: {
        summary: "Delete a url",
        tags: ["urls"],
        params: z.object({
          id: z.uuidv7()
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
      const { id, } = request.params;

      const result = await deleteShortenedUrl({ id, });

      if (isRight(result)) {
        const urlRightResult = unwrapEither(result);

        return reply.status(200).send({
          data: {
            url: urlRightResult.url
          },
          error: null
        });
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
