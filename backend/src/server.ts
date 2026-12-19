import Fastify from "fastify";
const AppServer = Fastify({
  logger: true,
 })
 AppServer.get("/", function (request, reply) {
  reply.send({hello:'world'})
})
AppServer.listen({ port: 3000 }, function (err, address) {
  if (err) {
    AppServer.log.error(err)
process.exit(1)
  }
})
