import db from './sqliteConnection.js';

const rebuild = process.argv.includes('--rebuild');

if (rebuild) {
  db.exec('DROP TABLE IF EXISTS accounts');
}

const schema = `
  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    password_hash TEXT NOT NULL
  );
`;

if (rebuild) {
  db.exec(schema);
  db.exec(
    "INSERT INTO accounts (email, first_name, last_name, password_hash) VALUES ('admin@admin.org', 'John', 'Doe', '$2b$14$BaC6o17FG3xQ7Mgm2cUPGOLH.hW0GHt86HWbNPj0ciyEvf7KcO3r2');",
  );
}
