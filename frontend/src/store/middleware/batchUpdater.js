export const batchUpdater = (config) => (set, get, api) => {
  let rafId = null;
  const queue = [];

  const batchedSet = (partial) => {
    queue.push(partial);
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        const batch = queue.slice();
        queue.length = 0;
        rafId = null;
        batch.forEach((p) => set(p));
      });
    }
  };

  return config(batchedSet, get, api);
};
