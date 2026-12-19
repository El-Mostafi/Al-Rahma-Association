import { randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const directory = new URL(".secrets/", import.meta.url);
mkdirSync(directory, { recursive: true, mode: 0o700 });

for (const environment of ["dev", "test"]) {
  for (const account of ["admin", "owner"]) {
    const name = environment + "-" + account;
    try {
      // Only the parent directory is private. The postgres UID in a Linux
      // container must be able to read the individual bind-mounted file.
      writeFileSync(new URL(name, directory), randomBytes(32).toString("hex"), {
        flag: "wx",
        mode: 0o644,
      });
      console.log("Created", name);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      console.log("Kept existing", name);
    }
  }
}
