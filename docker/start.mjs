import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import "./init-secrets.mjs";

execFileSync("docker", [
  "compose", "-p", "alrahma-dev", "-f", "compose.yml", "-f", "compose.dev.yml",
  "up", "--build", "-d", "--wait", "--wait-timeout", "180",
], {
  cwd: fileURLToPath(new URL(".", import.meta.url)),
  stdio: "inherit",
  windowsHide: true,
});

console.log("Al Rahma Institute is running at http://127.0.0.1:" + (process.env.ALRAHMA_WEB_PORT || "8088") + "/");
