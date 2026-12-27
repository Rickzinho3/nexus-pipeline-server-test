import { createServer } from "node:http";

const PORT = process.env.PORT || 3000;
const init = Date.now();
const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("App de teste - Versão 68");
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`✓ Already built in ${Date.now() - init}ms`);
  // setInterval(heartbeat, 10000);
})

// const heartbeat = () => {
//   console.log(`✓ Heartbeat at ${new Date().toLocaleString("pt-BR", {
//     day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit"
//   })}`
// );
// }