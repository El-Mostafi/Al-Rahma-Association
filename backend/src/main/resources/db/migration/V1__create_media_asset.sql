CREATE TABLE media_asset (
    id uuid PRIMARY KEY,
    storage_key varchar(512) NOT NULL UNIQUE CHECK (btrim(storage_key) <> ''),
    content_type varchar(127) NOT NULL CHECK (btrim(content_type) <> ''),
    alt_text_ar text NOT NULL,
    published_at timestamptz
);
