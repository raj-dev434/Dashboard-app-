import {
  loginSchema,
  signupSchema,
  resetPasswordRequestSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  mfaVerifySchema,
} from '@/lib/validations/auth';

describe('Auth Validation Schemas', () => {
  describe('loginSchema', () => {
    it('validates correct login data', () => {
      const result = loginSchema.safeParse({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid email', () => {
      const result = loginSchema.safeParse({
        email: 'invalid-email',
        password: 'password123',
      });
      expect(result.success).toBe(false);
    });

    it('rejects short password', () => {
      const result = loginSchema.safeParse({
        email: 'test@example.com',
        password: 'short',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('signupSchema', () => {
    it('validates correct signup data', () => {
      const result = signupSchema.safeParse({
        email: 'test@example.com',
        password: 'Password123',
        name: 'John Doe',
      });
      expect(result.success).toBe(true);
    });

    it('rejects password without uppercase', () => {
      const result = signupSchema.safeParse({
        email: 'test@example.com',
        password: 'password123',
        name: 'John Doe',
      });
      expect(result.success).toBe(false);
    });

    it('rejects password without number', () => {
      const result = signupSchema.safeParse({
        email: 'test@example.com',
        password: 'Password',
        name: 'John Doe',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('resetPasswordRequestSchema', () => {
    it('validates correct email', () => {
      const result = resetPasswordRequestSchema.safeParse({
        email: 'test@example.com',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid email', () => {
      const result = resetPasswordRequestSchema.safeParse({
        email: 'invalid-email',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('mfaVerifySchema', () => {
    it('validates correct 6-digit code', () => {
      const result = mfaVerifySchema.safeParse({
        code: '123456',
      });
      expect(result.success).toBe(true);
    });

    it('rejects non-numeric code', () => {
      const result = mfaVerifySchema.safeParse({
        code: 'abcdef',
      });
      expect(result.success).toBe(false);
    });

    it('rejects code with wrong length', () => {
      const result = mfaVerifySchema.safeParse({
        code: '12345',
      });
      expect(result.success).toBe(false);
    });
  });
});
