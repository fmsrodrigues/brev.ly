import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod/v4";

export const healthCheckRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    "/health",
    {
      schema: {
        summary: "Check if application is healthy",
        tags: ["infra"],
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      return reply.status(200).send({ message: "OK!!" });
    }
  );
};
