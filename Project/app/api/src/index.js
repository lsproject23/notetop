require('dotenv').config();
const server = require('./server');

const PORT = process.env.PORT || 3000;
server.listen({ port: PORT }, (err, address) => {
  if (err) {
    server.log.error(err);
    process.exit(1);
  }
  server.log.info(`Server listening at ${address}`);
});