package ma.alrahma.institute.media;

import java.time.Instant;
import java.util.UUID;

import jakarta.persistence.EntityManager;
import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.springframework.boot.test.context.SpringBootTest.WebEnvironment.RANDOM_PORT;

@SpringBootTest(webEnvironment = RANDOM_PORT, properties = "management.server.port=0")
@ActiveProfiles("test")
class MediaPersistenceTests {

    @Autowired
    private MediaAssetRepository assets;

    @Autowired
    private EntityManager entityManager;

    @Test
    void validatesMigrationHistoryOnTestPostgres(@Autowired JdbcTemplate jdbc, @Autowired Flyway flyway) {
        assertThat(jdbc.queryForObject("select current_database()", String.class)).isEqualTo("alrahma_test");
        flyway.validate();
        assertThat(flyway.info().pending()).isEmpty();
        assertThat(jdbc.queryForObject("""
                select count(*) from flyway_schema_history
                where version = '1' and success
                """, Integer.class)).isEqualTo(1);
    }

    @Test
    @Transactional
    void readsArabicMetadataFromPostgresAfterFlushingTheSession() {
        String key = "test/" + UUID.randomUUID() + ".webp";
        Instant publishedAt = Instant.parse("2026-01-10T18:00:00Z");
        var asset = assets.saveAndFlush(new MediaAsset(key, "image/webp", "مجلس قراءة في معهد الرحمة", publishedAt));
        entityManager.clear();

        var stored = assets.findById(asset.getId()).orElseThrow();
        assertThat(stored.getStorageKey()).isEqualTo(key);
        assertThat(stored.getContentType()).isEqualTo("image/webp");
        assertThat(stored.getAltTextAr()).isEqualTo("مجلس قراءة في معهد الرحمة");
        assertThat(stored.getPublishedAt()).isEqualTo(publishedAt);
    }

    @Test
    @Transactional
    void databaseRejectsDuplicateStorageKeys() {
        String key = "test/" + UUID.randomUUID() + ".pdf";
        assets.saveAndFlush(new MediaAsset(key, "application/pdf", "الجدول", null));
        assertThatThrownBy(() -> assets.saveAndFlush(new MediaAsset(key, "application/pdf", "نسخة", null)))
                .isInstanceOf(DataIntegrityViolationException.class);
    }
}
