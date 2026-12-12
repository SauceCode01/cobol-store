import express from "express";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";

const cobolStoreProcess = spawn("stdbuf", ["-oL", "./store"], {
  stdio: ["pipe", "pipe", "inherit"],
});
cobolStoreProcess.on("exit", () => process.exit(1));
const cobolOutputLines = createInterface({ input: cobolStoreProcess.stdout });
let pendingCommandQueue = Promise.resolve();
const sendCommandToCobol = (command) =>
  (pendingCommandQueue = pendingCommandQueue.then(
    () =>
      new Promise((resolve) => {
        cobolOutputLines.once("line", resolve);
        cobolStoreProcess.stdin.write(command + "\n");
      }),
  ));
const parseNumberOrZero = (value) => (/^\d{1,3}$/.test(String(value)) ? Number(value) : 0);
const respondWithCobolOutput = (response, command) =>
  sendCommandToCobol(command).then((jsonLine) =>
    response
      .status(jsonLine.startsWith('{"error"') ? 400 : 200)
      .type("json")
      .send(jsonLine),
  );

const application = express();
application.use(express.json());
application.get("/api/items", (_, response) => respondWithCobolOutput(response, "LIST-PRODUCTS"));
application.get("/api/items/:id", (request, response) =>
  respondWithCobolOutput(response, `GET-PRODUCT ${parseNumberOrZero(request.params.id)}`),
);
application.get("/api/cart", (_, response) => respondWithCobolOutput(response, "GET-CART"));
application.post("/api/cart", (request, response) =>
  respondWithCobolOutput(
    response,
    `ADD-TO-CART ${parseNumberOrZero(request.body?.id)} ${parseNumberOrZero(request.body?.qty)}`,
  ),
);
application.delete("/api/cart/:id", (request, response) =>
  respondWithCobolOutput(response, `REMOVE-FROM-CART ${parseNumberOrZero(request.params.id)}`),
);
application.post("/api/checkout", (_, response) => respondWithCobolOutput(response, "CHECKOUT"));
application.listen(8080);
