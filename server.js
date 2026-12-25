import { createServer } from "node:http";

const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("App de teste - Versão 29");
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`✓ Already built in 0.25ms`);
})