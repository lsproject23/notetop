const Fastify = require('fastify');
const notesRoutes = require('./routes/notes');
const fastify = Fastify({ logger: true });

fastify.register(require('fastify-jwt'), { secret: process.env.JWT_SECRET || 'devsecret' });

fastify.decorate('authenticate', async (request, reply) => {
  try {
    await request.jwtVerify();
  } catch (err) {
    reply.send(err);
  }
});

fastify.register(notesRoutes, { prefix: '/v1/notes' });

module.exports = fastify;