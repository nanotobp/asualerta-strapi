export default {
  routes: [
    {
      method: 'POST',
      path: '/report-sync',
      handler: 'report-sync.createFromSupabase',
      config: {
        auth: false,
      },
    },
  ],
};
