import { neon } from "@neondatabase/serverless";

async function seed() {
  if (process.env.VERCEL_ENV !== "preview") {
    console.log("Skipping seed: not a Preview deployment");
    return;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is missing in Preview");
  }

  const sql = neon(databaseUrl);

  await sql`
    INSERT INTO watchlist (name) VALUES
      ('Breaking Bad'),
      ('The Wire'),
      ('Severance'),
      ('Dark'),
      ('The Bear'),
      ('Succession'),
      ('Fleabag'),
      ('Andor')
    ON CONFLICT (name) DO NOTHING
  `;

  console.log("Preview seed complete");
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});