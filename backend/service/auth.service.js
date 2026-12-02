import encryption from '../lib/encryption.js';
import userService from '../service/user.service.js';

async function register(user) {
  const validationErrors = await validateRegister(user);

  if (validationErrors.length > 0) {
    return { created: null, error: validationErrors };
  }

  const passwordHash = await encryption.hashPassword(user.password);

  const created = await userService.add({
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    passwordHash,
  });

  return { user: created, error: null };
}

async function login(email, password) {
  const target = await userService.getByEmail(email);
  const targetPasswordHash = target?.passwordHash || '';

  const validationErrors = await validateLogin(
    email,
    password,
    targetPasswordHash,
  );

  if (validationErrors.length > 0) {
    return { user: null, error: validationErrors };
  }

  return { user: target, error: null };
}

async function validateRegister(user) {
  const validationErrors = [];

  if (!user) {
    throw new Error('register(): must provide user object as argument');
  }

  if (await userService.getByEmail(user.email)) {
    validationErrors.push({
      error: 'email_taken',
      description: 'email already taken',
    });
  }

  if (!user.email) {
    validationErrors.push({
      error: 'email_invalid',
      description: 'email must not be empty',
    });
  }

  if (!user.password) {
    validationErrors.push({
      error: 'password_invalid',
      description: 'password must not be empty',
    });
  }

  if (!user.firstName) {
    validationErrors.push({
      error: 'first_name_invalid',
      description: 'first name must not be empty',
    });
  }

  if (!user.lastName) {
    validationErrors.push({
      error: 'last_name_invalid',
      description: 'last name must not be empty',
    });
  }

  return validationErrors;
}

async function validateLogin(email, password, targetHash) {
  const validationErrors = [];

  const passwordMatches = await encryption.comparePassword(
    password,
    targetHash,
  );

  if (!passwordMatches) {
    validationErrors.push({
      error: 'credentials_incorrect',
      description: 'no account with that email and password found',
    });
  }

  if (!email) {
    validationErrors.push({
      error: 'email_invalid',
      description: 'email must not be empty',
    });
  }

  if (!password) {
    validationErrors.push({
      error: 'password_invalid',
      description: 'password must not be empty',
    });
  }

  return validationErrors;
}

export default {
  login,
  register,
};
