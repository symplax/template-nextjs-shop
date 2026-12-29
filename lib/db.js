import pg from 'pg';
import { firstProducts } from './shop';

// One pool for the whole app, kept across reloads while you develop.
const pool = () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set. Link a Postgres database to this app.');
  return (globalThis.shopPool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 }).on('error', (e) => console.error('Database connection lost:', e.message)));
};

/** Makes the tables and the example products once. Safe to run again: it never changes what is there. */
async function setUp() {
  const db = await pool().connect();
  try {
    await db.query('BEGIN');
    await db.query("SELECT pg_advisory_xact_lock(hashtext('shop-setup'))");
    const { rows } = await db.query("SELECT to_regclass('shop_products') AS there");
    if (!rows[0].there) {
      await db.query(`
        CREATE TABLE shop_products (id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, price INT NOT NULL CHECK (price >= 0), colour TEXT NOT NULL, picture TEXT, text TEXT NOT NULL);
        CREATE TABLE shop_orders (id SERIAL PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, address TEXT NOT NULL, total INT NOT NULL, items JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
      `);
      for (const p of firstProducts) await db.query('INSERT INTO shop_products (slug, name, price, colour, picture, text) VALUES ($1, $2, $3, $4, $5, $6)', [p.slug, p.name, p.price, p.colour, p.picture, p.text]);
    }
    await db.query('COMMIT');
  } catch (error) {
    await db.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    db.release();
  }
}

export async function query(sql, values) {
  globalThis.shopReady ??= setUp().catch((error) => { globalThis.shopReady = undefined; throw error; });
  await globalThis.shopReady;
  return (await pool().query(sql, values)).rows;
}

export const allProducts = () => query('SELECT * FROM shop_products ORDER BY id');
export const oneProduct = async (slug) => (await query('SELECT * FROM shop_products WHERE slug = $1', [slug]))[0];
