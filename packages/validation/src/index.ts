import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters').optional().or(z.literal('')),
});

export const projectSchema = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters').max(50),
  description: z.string().max(250).optional().or(z.literal('')),
});

export const databaseConnectionSchema = z.object({
  name: z.string().min(3, 'Connection name must be at least 3 characters'),
  type: z.enum(['POSTGRESQL', 'MYSQL']),
  host: z.string().min(1, 'Host is required'),
  port: z.number().int().min(1).max(65535),
  database: z.string().min(1, 'Database name is required'),
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const queryAnalysisSchema = z.object({
  queryText: z.string().min(10, 'SQL query must be at least 10 characters long'),
  explainAnalyze: z.boolean().default(false),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type DatabaseConnectionInput = z.infer<typeof databaseConnectionSchema>;
export type QueryAnalysisInput = z.infer<typeof queryAnalysisSchema>;
