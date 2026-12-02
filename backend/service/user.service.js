import users from '../database/user.repository.js';

async function add(user) {
  const inserted = await users.add(user);

  return inserted;
}

async function getByEmail(email) {
  return await users.getByEmail(email);
}

async function getById(id) {
  return await users.getById(id);
}

function toPublicUser(user) {
  const { passwordHash: _passwordHash, ...publicUser} = user;

  return publicUser;
}

export default {
  add,
  getByEmail,
  getById,
  toPublicUser,
}