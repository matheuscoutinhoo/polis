-- AlterTable
ALTER TABLE "events" ADD COLUMN     "identifiers" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "identifiersAt" TIMESTAMP(3),
ADD COLUMN     "previousEventId" TEXT;

-- CreateIndex
CREATE INDEX "events_previousEventId_idx" ON "events"("previousEventId");

-- CreateIndex
CREATE INDEX "events_identifiers_idx" ON "events" USING GIN ("identifiers");

-- AddForeignKey
ALTER TABLE "events" ADD CONSTRAINT "events_previousEventId_fkey" FOREIGN KEY ("previousEventId") REFERENCES "events"("id") ON DELETE SET NULL ON UPDATE CASCADE;
