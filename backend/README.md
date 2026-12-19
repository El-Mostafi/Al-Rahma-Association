# Al Rahma Institute API

The Spring Boot API uses PostgreSQL, Spring Data JPA and Flyway. The React site still uses [Phase 1 content](../frontend/src/data). See the [migration plan](../MIGRATION_PLAN.md) for the review steps.

For the containerized site, follow the [one-command setup](../README.md#run-the-local-site). The container uses the `container` profile, the Compose database hostname and a password mounted at `/run/secrets/spring.datasource.password`. Reach the API through [Nginx](http://127.0.0.1:8088/api/v1). The direct addresses below apply only when running the JAR on the host.

## Build and run

Use JDK 21 and [start both PostgreSQL services](../docker/README.md#start-locally) first. The project includes Maven Wrapper scripts for Windows and Unix. The first build downloads Maven and its dependencies. Run the commands below from the repository root. Keep the working directory at `backend/` when launching the JAR so the local profiles can read the existing secret files.

| Use | Profile | Database and owner | Local port | Password file relative to `backend/` |
| --- | --- | --- | --- | --- |
| Packaged service | `dev` by default | `alrahma_dev` | 15432 | `../docker/.secrets/dev-owner` |
| Maven tests | `test` | `alrahma_test` | 15433 | `../docker/.secrets/test-owner` |

Spring reads the existing password via a configuration tree. Keep the files out of Git. Clear any unrelated `SPRING_DATASOURCE_*` and `SPRING_FLYWAY_*` overrides before local testing. The test profile file is packaged only for tests.

### Windows PowerShell

If your default Java is older, point `JAVA_HOME` to your JDK 21 directory for this session. Adjust the path if necessary.

```powershell
Set-Location backend
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
.\mvnw.cmd clean verify
& "$env:JAVA_HOME\bin\java.exe" -jar .\target\alrahma-api-0.0.1-SNAPSHOT.jar
```

### macOS or Linux

With JDK 21 selected in the shell, run the following.

```sh
cd backend
./mvnw clean verify
java -jar target/alrahma-api-0.0.1-SNAPSHOT.jar
```

The tests start real HTTP servers on random ports. The packaged application uses the two loopback ports below. Press Ctrl+C in the server terminal to stop it. Stop the application before rebuilding its JAR on Windows.

## Validate step 2.1

| Local request | Expected response |
| --- | --- |
| [API root](http://127.0.0.1:8080/api/v1) | HTTP 200 with `{"service":"alrahma-api","version":"v1"}` |
| [Missing API path](http://127.0.0.1:8080/api/v1/missing) | HTTP 404 with a JSON error for an API request |
| [Internal health](http://127.0.0.1:8081/actuator/health) | HTTP 200 with status `UP`, probe group names and no component details |
| [Readiness](http://127.0.0.1:8081/actuator/health/readiness) | HTTP 200 with status `UP` |
| [Liveness](http://127.0.0.1:8081/actuator/health/liveness) | HTTP 200 with status `UP` |
| [Health on the API port](http://127.0.0.1:8080/actuator/health) | HTTP 404 |
| [Environment endpoint](http://127.0.0.1:8081/actuator/env) | HTTP 404 |

For an explicit JSON request from a second PowerShell window, use the following command.

```powershell
curl.exe -i -H "Accept: application/json, application/problem+json" http://127.0.0.1:8080/api/v1/missing
```

## Validate step 2.3

On first startup, Flyway creates its migration history and applies [V1](src/main/resources/db/migration/V1__create_media_asset.sql). The `media_asset` table stores an ID, a unique storage key, the content type, Arabic alternative text and an optional publication time. This step adds no uploads, public media endpoints or imported content. Hibernate validates the schema on every start. Add a new versioned migration for future changes and keep applied scripts unchanged.

The regular `clean verify` build checks the HTTP endpoints, the test database name, the Flyway history and the JPA mapping. It flushes an Arabic record, clears the persistence context and reads back from PostgreSQL. A deliberate duplicate-key test exercises the unique constraint, so a PostgreSQL `23505` warning is expected. These writes roll back.

**The separate restart check briefly stops the test database.** Run it when nobody else needs the test instance. From `backend/`, use one of the following commands.

```powershell
.\mvnw.cmd "-Dtest=DatabaseLifecycleIT" test
```

```sh
./mvnw -Dtest=DatabaseLifecycleIT test
```

[DatabaseLifecycleIT](src/test/java/ma/alrahma/institute/DatabaseLifecycleIT.java) starts two successive application contexts. It checks that the V1 installation timestamp and checksum stay unchanged and that a committed Arabic record survives. It stops only the `alrahma-test` PostgreSQL service, verifies both probes, restarts the service and waits for the existing application to reconnect. It reads the record again and removes it.

| Test database | Readiness | Liveness |
| --- | --- | --- |
| Available | 200 UP | 200 UP |
| Stopped | 503 DOWN | 200 UP |
| Reconnected | 200 UP | 200 UP |

If the restart check is interrupted, use the [test start command](../docker/README.md#start-locally) to restore the test service. Keep the existing volumes.
