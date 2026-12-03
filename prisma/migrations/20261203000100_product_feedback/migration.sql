CREATE TABLE "ProductFeedback" (
    "id" UUID PRIMARY KEY,
    "title" VARCHAR(120) NOT NULL,
    "message" VARCHAR(3000) NOT NULL,
    "rating" INTEGER NOT NULL CHECK ("rating" BETWEEN 0 AND 5),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "ProductFeedback_createdAt_id_idx" ON "ProductFeedback" ("createdAt", "id");
