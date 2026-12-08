CREATE EXTENSION IF NOT EXISTS citext;

CREATE TYPE "Biome" AS ENUM ('amazon', 'cloud', 'spiny', 'peat');

CREATE TABLE "Enclosure" (
    "id" SERIAL PRIMARY KEY,
    "name" CITEXT NOT NULL,
    "type" "Biome" NOT NULL,
    "temperature" DOUBLE PRECISION NOT NULL,
    "humidity" DOUBLE PRECISION NOT NULL,
    "isMistingActive" BOOLEAN NOT NULL,
    "lastMaintenance" TEXT NOT NULL,
    "inhabitants" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[]
);

CREATE UNIQUE INDEX "Enclosure_name_key" ON "Enclosure"("name");
