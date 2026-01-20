import { routing } from '@/i18n/routing';

describe('i18n Routing', () => {
  it('has correct locales', () => {
    expect(routing.locales).toEqual(['en', 'nl', 'fr']);
  });

  it('has default locale', () => {
    expect(routing.defaultLocale).toBe('en');
  });

  it('includes all required locales', () => {
    expect(routing.locales).toContain('en');
    expect(routing.locales).toContain('nl');
    expect(routing.locales).toContain('fr');
  });
});
