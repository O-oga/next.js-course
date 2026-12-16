import { neon } from "@neondatabase/serverless";
import { auth } from "../auth/server";

const sql = neon(process.env.TV_DB_DATABASE_URL!);

async function requireUserId() {
  const { data: session } = await auth.getSession();
  const userId = session?.user?.id;
  if (!userId) {
    throw new Error("Not authenticated");
  }
  return userId;
}

export const getWatchlist = async () => {
  const userId = await requireUserId();
  const rows = await sql`SELECT name FROM watchlist WHERE user_id = ${userId}::uuid ORDER BY id`;
  return rows.map((row: { name: string }) => row.name);
};

export const addToWatchlist = async (name: string) => {
  const userId = await requireUserId();
  await sql`
    INSERT INTO watchlist (name, user_id)
    VALUES (${name}, ${userId}::uuid)
    ON CONFLICT (user_id, name) DO NOTHING
  `;
};
