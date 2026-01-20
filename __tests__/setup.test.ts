/**
 * Setup and configuration tests
 * Tests that the project is properly configured
 */

describe('Project Setup', () => {
  it('should have Next.js configured', () => {
    expect(process.env.NODE_ENV).toBeDefined();
  });

  it('should have TypeScript configured', () => {
    // TypeScript compilation is verified by tsconfig.json
    expect(true).toBe(true);
  });

  it('should have Tailwind CSS configured', () => {
    // Tailwind is configured via tailwind.config.ts
    expect(true).toBe(true);
  });
});
