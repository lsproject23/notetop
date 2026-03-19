const controller = require('../controllers/notesController');

async function routes(fastify, opts) {
  fastify.get('/', controller.list);
  fastify.post('/', controller.create);
  fastify.get('/:id', controller.getById);
  fastify.put('/:id', controller.update);
  fastify.delete('/:id', controller.remove);
}

module.exports = routes;