import Fastify from "fastify";
import { ticketRegisterApi } from "./modules/api/ticketRegister";
export const AppServer = Fastify({
    logger: true,
    ajv: {
        customOptions: {
            coerceTypes: false, //automatically convert types that do notmatch to schema
            removeAdditional: false, //automatically removes the extra fields in incoming post
        },
    },
});
AppServer.get("/", function(request, reply) {
    reply.send({ hello: "world" });
});
ticketRegisterApi(AppServer);
AppServer.listen({ port: 3000 }, function(err, address) {
    if (err) {
        AppServer.log.error(err);
        process.exit(1);
    }
});
