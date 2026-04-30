import "dotenv/config";

async function main() {
  try {
    const { db } = await import("./index");
    await db.execute("select 1");
    console.log("Database connection check passed.");
  } catch {
    console.error("Database connection check failed.");
    process.exit(1);
  }
}

void main();
