# Local PostgreSQL for معهد الرحمة

For the full site, use the [one-command startup](../README.md#run-the-local-site). The commands below are for working on PostgreSQL separately.

Step 2.2 runs PostgreSQL 18.7 for development and tests. Each environment has a separate Compose project, network, named volume, database and pair of passwords. [Step 2.3](../backend/README.md#validate-step-23) connects Spring Boot to these databases and applies Flyway migrations.

| Project | Local address | Database and owner login | Named volume |
| --- | --- | --- | --- |
| `alrahma-dev` | `127.0.0.1:15432` | `alrahma_dev` | `alrahma-dev_pgdata` |
| `alrahma-test` | `127.0.0.1:15433` | `alrahma_test` | `alrahma-test_pgdata` |

## Start locally

Use Docker with Linux containers, Docker Compose v2 and Node.js. Run the commands from the repository root. The scripts use only built-in Node.js modules.

```sh
node docker/init-secrets.mjs
docker compose -p alrahma-dev -f docker/compose.yml -f docker/compose.dev.yml up -d --wait postgres
docker compose -p alrahma-test -f docker/compose.yml -f docker/compose.test.yml up -d --wait postgres
```

The first command creates four random passwords under the Git-ignored `docker/.secrets/` directory. Existing files are preserved. Compose mounts the selected two files as secrets. Use the matching `dev-owner` or `test-owner` file when connecting from a local SQL client. The separate `*-admin` files are for the PostgreSQL bootstrap administrator.

Keep the files private and retain them with the local volumes. PostgreSQL applies passwords and [creates the database owner](postgres/01-owner.sql) on the first initialization of an empty volume. Replacing a file alone will leave the database password unchanged.

The [base configuration](compose.yml) pins the [official PostgreSQL image](https://hub.docker.com/_/postgres) by version and digest, mounts the PostgreSQL 18 data volume at `/var/lib/postgresql` and runs an authenticated SQL health check. Always pair it with one environment override.

## Inspect without interrupting connections

```sh
docker compose -p alrahma-dev -f docker/compose.yml -f docker/compose.dev.yml ps
docker compose -p alrahma-test -f docker/compose.yml -f docker/compose.test.yml ps
```

Both services should report `healthy`. Each service should publish only its own loopback port.

## Validate persistence and isolation

**This check briefly interrupts connections to both local databases.** Run it when no other local work needs an active connection.

```sh
node docker/verify-postgres.mjs
```

The check starts both services, verifies their port mappings, UTF-8 encoding and owner privileges, and checks that each cluster contains only its own Al Rahma database. It writes distinct Arabic records into uniquely named probe tables, recreates the containers with the same volumes and verifies the container IDs changed and the records survived. It removes its own probe tables and leaves both databases running.

## Stop and resume

```sh
docker compose -p alrahma-dev -f docker/compose.yml -f docker/compose.dev.yml stop postgres
docker compose -p alrahma-test -f docker/compose.yml -f docker/compose.test.yml stop postgres
```

Repeat the start commands to resume with the same data. Avoid `down -v` because it removes the named volumes.
