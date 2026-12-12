

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/blog/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/4.2fb3955d.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js","_app/immutable/chunks/globals.7f7f1b26.js","_app/immutable/chunks/each.ae22d478.js","_app/immutable/chunks/config.17003963.js"];
export const stylesheets = ["_app/immutable/assets/4.48606a86.css"];
export const fonts = [];
