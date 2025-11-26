import { Context, Next } from 'koa';

export default (config: { secret: string }) => {
  return async (ctx: Context, next: Next) => {
    const token = ctx.request.headers['x-supabase-token'];

    if (token !== process.env.SUPABASE_WEBHOOK_KEY) {
      ctx.unauthorized('Invalid Supabase token');
      return;
    }

    await next();
  };
};
