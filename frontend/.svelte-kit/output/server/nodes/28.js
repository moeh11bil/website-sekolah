

export const index = 28;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dashboard/student/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/28.7855530e.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js"];
export const stylesheets = [];
export const fonts = [];
