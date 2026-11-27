import {
  findUserByEmail,
  createUser,
} from '../repositories/auth.repository.js';

import {
  hashPassword,
  comparePassword,
} from '../utils/password.utils.js';

import { generateToken } from '../utils/jwt.utils.js';

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new Error('Email already registered');
  }

  const hashedPassword = await hashPassword(password);

  const user = await createUser(name, email, hashedPassword);

  const token = generateToken(user.id, user.role);

  return { user, token };
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken(user.id, user.role);

  const { password: _password, ...safeUser } = user;

  return { user: safeUser, token };
};