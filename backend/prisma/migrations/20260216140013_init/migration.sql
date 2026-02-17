-- CreateTable
CREATE TABLE "Game" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "playerName" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "lines" INTEGER NOT NULL,
    "level" INTEGER NOT NULL,
    "durationMs" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "Game_playerName_idx" ON "Game"("playerName");

-- CreateIndex
CREATE INDEX "Game_score_idx" ON "Game"("score");

-- CreateIndex
CREATE INDEX "Game_createdAt_idx" ON "Game"("createdAt");
