#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

# Never interrupt the developer's Compose projects during a restart test.
prefix="alrahma-ci-$(node -p "require('node:crypto').randomBytes(6).toString('hex')")"
export ALRAHMA_TEST_PROJECT="$prefix-test"
export ALRAHMA_DEV_DB_PORT=0 ALRAHMA_WEB_PORT=0
# Docker can reassign port 0 on restart. Keep the JDBC address stable throughout
# the outage test by choosing a free loopback port once for this project.
ALRAHMA_TEST_DB_PORT=$(node -e '
  const server = require("node:net").createServer();
  server.listen(0, "127.0.0.1", () => {
    console.log(server.address().port);
    server.close();
  });
')
export ALRAHMA_TEST_DB_PORT
db=(docker compose -p "$ALRAHMA_TEST_PROJECT" -f docker/compose.yml -f docker/compose.test.yml)
site=(docker compose -p "$prefix-site" -f docker/compose.yml -f docker/compose.dev.yml)

node docker/init-secrets.mjs
cleanup() {
  local result=$?
  if (( result != 0 )); then
    "${db[@]}" ps -a || true
    "${site[@]}" ps -a || true
    "${site[@]}" logs --tail 60 backend nginx || true
  fi
  "${site[@]}" down --volumes --rmi local || result=1
  "${db[@]}" down --volumes || result=1
  exit "$result"
}
trap cleanup EXIT

echo "Checking Spring Boot and PostgreSQL in $ALRAHMA_TEST_PROJECT"
"${db[@]}" up -d --wait --wait-timeout 120 postgres
db_address=$("${db[@]}" port postgres 5432)
[[ $db_address == "127.0.0.1:$ALRAHMA_TEST_DB_PORT" ]]
(
  cd backend
  export SPRING_DATASOURCE_URL="jdbc:postgresql://$db_address/alrahma_test"
  wrapper=./mvnw
  if [[ ${OS:-} == Windows_NT ]]; then wrapper=./mvnw.cmd; fi
  "$wrapper" -B -ntp clean verify
  "$wrapper" -B -ntp -Dtest=DatabaseLifecycleIT test
)
[[ $("${db[@]}" port postgres 5432) == "$db_address" ]]

echo "Building and checking the full site in $prefix-site"
build_args=()
if [[ -n ${MVNW_REPOURL:-} ]]; then
  build_args=(--build-arg MVNW_REPOURL --build-arg MAVEN_ARGS)
fi
"${site[@]}" build "${build_args[@]}"
"${site[@]}" up --no-build -d --wait --wait-timeout 180
web_address=$("${site[@]}" port nginx 8080)
[[ $web_address =~ ^127\.0\.0\.1:[1-9][0-9]*$ ]]
"${site[@]}" exec -T nginx nginx -t
ALRAHMA_WEB_PORT="${web_address##*:}" node docker/verify-proxy.mjs
node ci/browser.mjs "http://$web_address"
