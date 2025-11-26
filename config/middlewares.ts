export default [
  'strapi::logger',
  'strapi::errors',

  
  {
    name: 'global::supabase-key',
    config: {
      secret: process.env.SUPABASE_WEBHOOK_KEY,
    },
  },

  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
