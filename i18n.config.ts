export const i18n = {
    defaultLocale: 'mn',
    locales: ['en', 'mn','cn']
  } as const
  
  export type Locale = (typeof i18n)['locales'][number]