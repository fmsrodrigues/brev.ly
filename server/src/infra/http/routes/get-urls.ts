import { listShortenedUrls } from "@/app/functions/list-shortened-urls";
import { unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod/v4";

export const getUrlsRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    "/urls",
    {
      schema: {
        summary: "Get urls",
        tags: ["urls"],
        querystring: z.object({
          sortBy: z.enum(["createdAt"]).optional(),
          sortDirection: z.enum(["asc", "desc"]).optional(),
          page: z.coerce.number().optional().default(1),
          pageSize: z.coerce.number().optional().default(20),
        }),
        response: {
          200: z.object({
            urls: z.array(
              z.object({
                id: z.string(),
                originalUrl: z.url(),
                shortenedUrl: z.string(),
                accessCount: z.number(),
                createdAt: z.date(),
              }),
            ),
            total: z.number(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { sortBy, sortDirection, page, pageSize, } = request.query;

      const result = await listShortenedUrls({ sortBy, sortDirection, page, pageSize, });

      const { urls, total } = unwrapEither(result);

      return reply.status(200).send({ urls, total, });
    }
  );
};
