import http from 'http';
import app from './app';

const server = http.createServer(app);

const PORT = 8100;

server.listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});
