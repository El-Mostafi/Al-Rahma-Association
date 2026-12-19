package ma.alrahma.institute.media;

import java.time.Instant;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "media_asset")
public class MediaAsset {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "storage_key", nullable = false, unique = true, length = 512)
    private String storageKey;

    @Column(name = "content_type", nullable = false, length = 127)
    private String contentType;

    @Column(name = "alt_text_ar", nullable = false, columnDefinition = "text")
    private String altTextAr;

    @Column(name = "published_at")
    private Instant publishedAt;

    protected MediaAsset() {
    }

    public MediaAsset(String storageKey, String contentType, String altTextAr, Instant publishedAt) {
        this.storageKey = storageKey;
        this.contentType = contentType;
        this.altTextAr = altTextAr;
        this.publishedAt = publishedAt;
    }

    public UUID getId() {
        return id;
    }

    public String getStorageKey() {
        return storageKey;
    }

    public String getContentType() {
        return contentType;
    }

    public String getAltTextAr() {
        return altTextAr;
    }

    public Instant getPublishedAt() {
        return publishedAt;
    }
}
