-- The official image runs this once when it initializes an empty volume.
-- Use a local login named after its database, separate from the cluster admin.
\getenv database POSTGRES_DB
\set owner_password `cat /run/secrets/db_owner`

CREATE ROLE :"database" LOGIN PASSWORD :'owner_password';
ALTER DATABASE :"database" OWNER TO :"database";
