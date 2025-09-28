import fastifyCors from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import scalarUI from "@scalar/fastify-api-reference";
import { fastify } from "fastify";
import { hasZodFastifySchemaValidationErrors, jsonSchemaTransform, serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
import { createUrlRoute } from "./routes/create-url";
import { deleteUrlRoute } from "./routes/delete-url";
import { exportReportsRoute } from "./routes/export-reports";
import { getRedirectRoute } from "./routes/get-redirect";
import { getUrlsRoute } from "./routes/get-urls";
import { healthCheckRoute } from "./routes/health-check";

const server = fastify();

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.setErrorHandler((error, request, reply) => {
  console.log(error);

  if (hasZodFastifySchemaValidationErrors(error)) {
    return reply.status(400).send({
      data: null,
      error: {
        message: "Validation error.",
        issues: error.validation,
      }
    });
  }

  return reply.status(500).send({
    data: null,
    error: {
      message: "Internal server error.",
    }
  });
});

server.register(fastifyCors, { origin: "*", methods: "*" });

server.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Upload Server",
      version: "1.0.0",
    },
  },

  transform: jsonSchemaTransform,
});

server.get('/openapi.json', () => server.swagger())

server.register(scalarUI, {
  routePrefix: '/docs',
})

server.register(healthCheckRoute);

server.register(createUrlRoute);
server.register(getUrlsRoute);
server.register(getRedirectRoute);
server.register(deleteUrlRoute);

server.register(exportReportsRoute);

server.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
  console.log("HTTP server running");
});
