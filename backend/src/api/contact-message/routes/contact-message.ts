export default {
  routes: [
    {
      method: 'POST',
      path: '/contact-messages',
      handler: 'contact-message.create',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/contact-messages',
      handler: 'contact-message.find',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
