import { init, shutdown } from "pendo-server-sdk";
import { createApp } from "./app.js";

// Pendo Agent Analytics for the Tripwise Assistant. Set PENDO_DISABLED=true to turn it off.
init({
  apiKey: "76003775-6c5d-43aa-b5c7-0a52c0e4b55e",
  agentId: "EunPardNTc-tkhrYXi9uVLTnG9g",
  endpoint: "https://app.pendo-dev.pendo-dev.com",
  autoPatch: true,
});

const port = Number(process.env.PORT) || 3001;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

createApp(corsOrigin).listen(port, () => {
  console.log(`Tripwise API on port ${port}, allowing ${corsOrigin}`);
});

// Send any buffered Pendo events before the process exits.
async function stop(): Promise<void> {
  await shutdown();
  process.exit(0);
}
process.on("SIGINT", () => void stop());
process.on("SIGTERM", () => void stop());
