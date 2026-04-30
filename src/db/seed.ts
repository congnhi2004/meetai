import "dotenv/config";

import { eq } from "drizzle-orm";

import { db } from "./index";
import { dbConnectionChecks } from "./schema";

const smokeCheck = {
  id: "meetai-drizzle-smoke-test",
  message: "MeetAI Drizzle connection smoke test",
};

async function main() {
  await db
    .insert(dbConnectionChecks)
    .values(smokeCheck)
    .onConflictDoUpdate({
      target: dbConnectionChecks.id,
      set: {
        message: smokeCheck.message,
      },
    });

  const rows = await db
    .select()
    .from(dbConnectionChecks)
    .where(eq(dbConnectionChecks.id, smokeCheck.id))
    .limit(1);

  console.log(`Seeded ${rows.length} db_connection_checks row.`);
}

void main().catch(() => {
  console.error("Database seed failed.");
  process.exit(1);
});
