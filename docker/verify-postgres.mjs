import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL(".", import.meta.url));
const targets = ["dev", "test"];
const table = "public.rahma_probe_" + randomBytes(8).toString("hex");

function compose(target, args, input) {
  const project = ["-p", "alrahma-" + target, "-f", "compose.yml", "-f", "compose." + target + ".yml"];
  return execFileSync("docker", ["compose", ...project, ...args], {
    cwd, input, encoding: "utf8", windowsHide: true, stdio: ["pipe", "pipe", "inherit"],
  }).trim();
}

function query(target, sql) {
  // Only the container reads the password. Pass the SQL on stdin as UTF-8.
  return compose(target, [
    "exec", "-T", "postgres", "sh", "-ec",
    'PGPASSWORD="$(cat /run/secrets/db_owner)" psql -XAtqw -v ON_ERROR_STOP=1 ' +
    '-h 127.0.0.1 -U "$POSTGRES_DB" -d "$POSTGRES_DB"',
  ], sql);
}

function start(target, recreate = false) {
  const args = ["up", "-d", "--wait", "--wait-timeout", "100", "--no-deps"];
  if (recreate) args.push("--force-recreate");
  compose(target, [...args, "postgres"]);
  const id = compose(target, ["ps", "-q", "postgres"]);
  assert.ok(id, "Missing container for " + target);
  return id;
}

const created = [];
const ids = new Map();
try {
  for (const target of targets) {
    ids.set(target, start(target));
    const db = "alrahma_" + target;
    const port = target === "dev" ? 15432 : 15433;
    assert.equal(compose(target, ["port", "postgres", "5432"]), "127.0.0.1:" + port);
    assert.equal(query(target, `
      SELECT current_database(), current_user, rolsuper, rolcreatedb, rolcreaterole,
             current_setting('server_encoding')
      FROM pg_roles WHERE rolname = current_user;
    `), [db, db, "f", "f", "f", "UTF8"].join("|"));
    assert.equal(query(target, `
      SELECT datname FROM pg_database WHERE datname IN ('alrahma_dev', 'alrahma_test');
    `), db);
    query(target, `
      BEGIN;
      CREATE TABLE ${table} (marker text NOT NULL);
      INSERT INTO ${table} VALUES ('معهد الرحمة ${target}');
      COMMIT;
    `);
    created.push(target);
    console.log(target, "verified local port, database and non-superuser login");
  }

  for (const target of targets) {
    const previous = ids.get(target);
    const current = start(target, true);
    assert.notEqual(current, previous);
    assert.equal(query(target, `SELECT marker FROM ${table};`), "معهد الرحمة " + target);
    console.log(target, previous.slice(0, 12), "->", current.slice(0, 12), "kept its own Arabic record");
  }
} finally {
  for (const target of created) {
    try {
      query(target, `DROP TABLE ${table};`);
    } catch {
      console.error("Check probe cleanup in", target, table);
      process.exitCode = 1;
    }
  }
}
