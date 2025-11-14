// scripts/init-db.js
import { initDb } from '../lib/db.js';

async function main() {
  try {
    await initDb();
    console.log('Database initialized successfully.');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
}

main();
