# Al Rahma Institute API

Step 2.1 runs the Spring Boot service on this computer. It has no database dependency. The React site still uses the [Phase 1 content](../frontend/src/data). See the [migration plan](../MIGRATION_PLAN.md) for the review steps.

## Build and run

Use JDK 21. The project includes Maven Wrapper scripts for Windows and Unix. The first build downloads Maven and its dependencies. Run these commands from the repository root.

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

The tests start real HTTP servers on random ports. The packaged application uses the two loopback ports below. Press Ctrl+C in the server terminal to stop it.

## Validate step 2.1

| Local request | Expected response |
| --- | --- |
| [API root](http://127.0.0.1:8080/api/v1) | HTTP 200 with `{"service":"alrahma-api","version":"v1"}` |
| [Missing API path](http://127.0.0.1:8080/api/v1/missing) | HTTP 404 with a JSON error for an API request |
| [Internal health](http://127.0.0.1:8081/actuator/health) | HTTP 200 with status `UP`, probe group names and no component details |
| [Readiness](http://127.0.0.1:8081/actuator/health/readiness) | HTTP 200 with status `UP` |
| [Health on the API port](http://127.0.0.1:8080/actuator/health) | HTTP 404 |
| [Environment endpoint](http://127.0.0.1:8081/actuator/env) | HTTP 404 |

For an explicit JSON request from a second PowerShell window, use the following command.

```powershell
curl.exe -i -H "Accept: application/json, application/problem+json" http://127.0.0.1:8080/api/v1/missing
```

Health currently covers the running application. Step 2.3 will add database readiness. The local listeners are separate so that Nginx can later proxy only the API port.
