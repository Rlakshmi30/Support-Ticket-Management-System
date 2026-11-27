import { Request, Response } from 'express';
import { registerUser, loginUser } from '../services/auth.service.js';
import { registerSchema, loginSchema } from '../validators/auth.validators.js';

export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const result = await registerUser(
      validatedData.name,
      validatedData.email,
      validatedData.password
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result
    });
  } catch (error: any) {
    res.status(error.message === 'Email already registered' ? 409 : 400).json({
      success: false,
      message: error.message
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const result = await loginUser(
      validatedData.email,
      validatedData.password
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
  } catch (error: any) {
    res.status(error.message === 'Invalid email or password' ? 401 : 400).json({
      success: false,
      message: error.message
    });
  }
};