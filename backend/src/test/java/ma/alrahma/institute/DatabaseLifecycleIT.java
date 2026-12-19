package ma.alrahma.institute;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.UUID;

import ma.alrahma.institute.media.MediaAsset;
import ma.alrahma.institute.media.MediaAssetRepository;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.jdbc.core.JdbcTemplate;
import tools.jackson.databind.json.JsonMapper;

import static org.assertj.core.api.Assertions.assertThat;
import static org.awaitility.Awaitility.await;

// Opt in with -Dtest=DatabaseLifecycleIT. This test interrupts the test database.
class DatabaseLifecycleIT {

    @Test
    void persistsAcrossRestartsAndRecoversAfterDatabaseOutage() throws Exception {
        String key = "test/" + UUID.randomUUID() + ".webp";
        String caption = "صورة من معهد الرحمة";
        UUID id;
        String firstMigration;
        try (var app = startTestApplication()) {
            firstMigration = migrationStamp(app);
            var assets = app.getBean(MediaAssetRepository.class);
            id = assets.saveAndFlush(new MediaAsset(key, "image/webp", caption, null)).getId();
        }

        try (var app = startTestApplication(); var client = HttpClient.newHttpClient()) {
            var assets = app.getBean(MediaAssetRepository.class);
            int port = app.getEnvironment().getRequiredProperty("local.management.port", Integer.class);
            try {
                assertThat(migrationStamp(app)).isEqualTo(firstMigration);
                assertThat(assets.findById(id).orElseThrow().getStorageKey()).isEqualTo(key);
                checkProbe(client, port, "readiness", 200, "UP");
                try {
                    compose("stop");
                    checkProbe(client, port, "readiness", 503, "DOWN");
                    checkProbe(client, port, "liveness", 200, "UP");
                } finally {
                    compose("start");
                }
                await().atMost(Duration.ofSeconds(60)).untilAsserted(
                        () -> checkProbe(client, port, "readiness", 200, "UP"));
                assertThat(assets.findById(id).orElseThrow().getAltTextAr()).isEqualTo(caption);
            } finally {
                assets.deleteById(id);
            }
        }
    }

    private ConfigurableApplicationContext startTestApplication() {
        return SpringApplication.run(AlRahmaApplication.class, "--spring.profiles.active=test",
                "--server.port=0", "--management.server.port=0");
    }

    private String migrationStamp(ConfigurableApplicationContext app) {
        JdbcTemplate jdbc = app.getBean(JdbcTemplate.class);
        assertThat(jdbc.queryForObject("select current_database()", String.class)).isEqualTo("alrahma_test");
        return jdbc.queryForObject("""
                select installed_on::text || ':' || checksum
                from flyway_schema_history where version = '1' and success
                """, String.class);
    }

    private void checkProbe(HttpClient client, int port, String probe, int code, String status)
            throws IOException, InterruptedException {
        var url = URI.create("http://127.0.0.1:" + port + "/actuator/health/" + probe);
        var request = HttpRequest.newBuilder(url).timeout(Duration.ofSeconds(8)).build();
        var response = client.send(request, HttpResponse.BodyHandlers.ofString());
        assertThat(response.statusCode()).isEqualTo(code);
        assertThat(new JsonMapper().readTree(response.body()).path("status").asString()).isEqualTo(status);
        System.out.printf("%s returned %d %s%n", probe, code, status);
    }

    private void compose(String action) throws IOException, InterruptedException {
        String project = System.getenv().getOrDefault("ALRAHMA_TEST_PROJECT", "alrahma-test");
        assertThat(project).matches("alrahma-test|alrahma-ci-[0-9a-f]{12}-test");
        var process = new ProcessBuilder("docker", "compose", "-p", project,
                "-f", "../docker/compose.yml", "-f", "../docker/compose.test.yml", action, "postgres")
                .inheritIO().start();
        assertThat(process.waitFor()).as("docker compose %s postgres", action).isZero();
    }
}
