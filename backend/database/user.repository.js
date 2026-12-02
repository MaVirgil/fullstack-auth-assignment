import db from './sqliteConnection.js';

async function add(user) {
  const result = await db
    .prepare(
      'INSERT INTO accounts (email, first_name, last_name, password_hash) values (?, ?, ?, ?) RETURNING *',
    )
    .get(user.email, user.firstName, user.lastName, user.passwordHash);

  return result ? toUserObject(result) : undefined;
}

async function getByEmail(email) {
  const result = await db
    .prepare('SELECT * FROM accounts WHERE email = ?')
    .get(email);

  return result ? toUserObject(result) : undefined;
}

async function getById(id) {
  const result = await db
    .prepare('SELECT * FROM accounts WHERE id = ?')
    .get(id);

  return result ? toUserObject(result) : undefined;
}

function toUserObject(dbResult) {
  return {
    id: dbResult?.id,
    email: dbResult?.email,
    firstName: dbResult?.first_name,
    lastName: dbResult?.last_name,
    passwordHash: dbResult?.password_hash,
  };
}

export default {
  add,
  getByEmail,
  getById,
};
