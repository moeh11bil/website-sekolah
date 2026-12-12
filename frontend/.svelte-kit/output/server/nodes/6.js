

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dashboard/admin/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/6.e9b1b3f6.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js","_app/immutable/chunks/auth.27c60c4f.js","_app/immutable/chunks/index.dfd29b2d.js","_app/immutable/chunks/theme.c245dd2d.js","_app/immutable/chunks/config.17003963.js"];
export const stylesheets = [];
export const fonts = [];
