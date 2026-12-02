import db from './sqliteConnection.js';
import config from '../lib/config.js';
import encryption from '../lib/encryption.js';

const REBUILD = config.REBUILD_DATABASE;
const TEST_USER_EMAIL = config.TEST_USER_EMAIL;
const TEST_USER_PASSWORD = await encryption.hashPassword(config.TEST_USER_PASSWORD);


const schema = `
  DROP TABLE IF EXISTS accounts;

  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    password_hash TEXT NOT NULL
  );
`;

if (REBUILD) {
  db.exec(schema);
  db.prepare(
    `INSERT INTO accounts (email, first_name, last_name, password_hash)
    VALUES (?, 'John', 'Doe', ?);`,
  ).get(TEST_USER_EMAIL, TEST_USER_PASSWORD);
}
