

export const index = 30;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/galeri/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/30.58a41d0c.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js","_app/immutable/chunks/each.ae22d478.js","_app/immutable/chunks/config.17003963.js"];
export const stylesheets = [];
export const fonts = [];
