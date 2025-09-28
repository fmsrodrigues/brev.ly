import { exportReports } from "@/app/functions/export-reports";
import { unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod/v4";

export const exportReportsRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    "/reports/exports",
    {
      schema: {
        summary: "Export reports",
        tags: ["reports"],
        response: {
          200: z.object({
            reportUrl: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const result = await exportReports();

      const { reportUrl } = unwrapEither(result);

      return reply.status(200).send({ reportUrl });
    }
  );
};
