//Import neon driver JS library designed for connecting to Neon serverless Postgres databases directly from Next.js,
// connect, query, and disconnect quickly
import { neon } from '@neondatabase/serverless';

if(!process.env.DATABASE_URL){
    throw new Error('DATABASE_URL is not set')
}
// function to run SQL queries against your Neon database
const sql = neon(process.env.DATABASE_URL);
export { sql };
