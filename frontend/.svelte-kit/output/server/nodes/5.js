

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/blog/_id_/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.7d987a4e.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js","_app/immutable/chunks/globals.7f7f1b26.js","_app/immutable/chunks/stores.8cae57ee.js","_app/immutable/chunks/singletons.d82476c2.js","_app/immutable/chunks/index.dfd29b2d.js","_app/immutable/chunks/paths.15c513b4.js","_app/immutable/chunks/config.17003963.js"];
export const stylesheets = ["_app/immutable/assets/5.c9116f6d.css"];
export const fonts = [];
