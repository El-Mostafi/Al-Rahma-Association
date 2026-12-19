# معهد الرحمة · Al Rahma Institute

## Run the local site

Use Node.js 22 and Docker with Linux containers and Compose v2. With Docker running, execute this command from the repository root.

```sh
node docker/start.mjs
```

Open [the homepage](http://127.0.0.1:8088/) or [an article](http://127.0.0.1:8088/news/1). The first build downloads the pinned images and project dependencies. The launcher creates missing local passwords, builds both images and waits for PostgreSQL, Spring Boot and Nginx to become healthy. Rerun it after source changes. Keep `docker/.secrets/` with your local database volumes and out of Git.

| Request | Destination |
| --- | --- |
| [Website](http://127.0.0.1:8088/) and browser routes | Nginx serves the built React site with the Phase 1 layout and static content. |
| [API root](http://127.0.0.1:8088/api/v1) | Nginx forwards the original API path to Spring Boot. |
| Internal readiness | Docker checks Spring Boot on the backend container's loopback interface. The host does not publish the API or management ports. |

The [development Compose file](docker/compose.dev.yml) connects Nginx and Spring Boot on one network and Spring Boot and PostgreSQL on another. The development database retains its loopback port for [local database work](docker/README.md). The test project runs independently.

## Validate step 2.4

Run these checks from the repository root while the development stack is up.

```sh
node docker/verify-proxy.mjs
docker compose -p alrahma-dev -f docker/compose.yml -f docker/compose.dev.yml ps
docker compose -p alrahma-dev -f docker/compose.yml -f docker/compose.dev.yml exec -T backend wget -qO- http://127.0.0.1:8081/actuator/health/readiness
```

Expect three healthy services and an internal status of `UP`. Reload [the article](http://127.0.0.1:8088/news/1) directly to see the Arabic article about صحيح البخاري. The [proxy check](docker/verify-proxy.mjs) verifies React entry points, asset responses, caching, the API, JSON errors, missing files and blocked management paths.

To stop the development stack while keeping the database, run the following command.

```sh
docker compose -p alrahma-dev -f docker/compose.yml -f docker/compose.dev.yml stop
```

See the [Nginx configuration](docker/nginx/nginx.conf), [standalone API tests](backend/README.md) and [migration plan](MIGRATION_PLAN.md). This is a local HTTP setup. Public HTTPS and the domain cutover remain later phases.
