export const logger = (config) => (set, get, api) => {
  return config(
    (args) => {
      if (import.meta.env.DEV) {
        console.group(`Store: ${api.name || 'update'}`);
        console.log('prev:', get());
        set(args);
        console.log('next:', get());
        console.groupEnd();
      } else {
        set(args);
      }
    },
    get,
    api,
  );
};
