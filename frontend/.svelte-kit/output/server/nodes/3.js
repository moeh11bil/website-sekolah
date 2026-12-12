

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.4f8d1861.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js","_app/immutable/chunks/each.ae22d478.js","_app/immutable/chunks/config.17003963.js"];
export const stylesheets = ["_app/immutable/assets/3.4973508b.css"];
export const fonts = [];
