import { createServer } from "node:http";

const PORT = process.env.PORT || 3000;
const init = Date.now();

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("App de teste - Versão 69");
});

server.listen(PORT, () => {
  console.log(`Server was started and are listening on port ${PORT}`);
  console.log(`✓ Already built in ${Date.now() - init}ms`);
})