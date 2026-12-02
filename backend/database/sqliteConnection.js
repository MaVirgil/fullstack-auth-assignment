import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DB_PATH = path.resolve(
  import.meta.dirname,
  './auth_test.db',
);

const db = new DatabaseSync(DB_PATH);

export default db;
