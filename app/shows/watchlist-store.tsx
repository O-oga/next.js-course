import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.TV_DB_DATABASE_URL!);

export const getWatchlist = async () => {
    const rows = await sql`SELECT name FROM watchlist ORDER BY id`;
    return rows.map((row: any) => row.name as string);
}

export const addToWatchlist = async (name: string) => {
    await sql`INSERT INTO watchlist (name) VALUES (${name})`;
}
