-- CreateTable
CREATE TABLE "SessionReplay" (
    "id" SERIAL NOT NULL,
    "sessionId" TEXT NOT NULL,
    "projectId" INTEGER NOT NULL,
    "mouseEvents" JSONB NOT NULL,
    "scrollEvents" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SessionReplay_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SessionReplay" ADD CONSTRAINT "SessionReplay_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
