

export const index = 29;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dashboard/teacher/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/29.9bfca54d.js","_app/immutable/chunks/scheduler.153e9f21.js","_app/immutable/chunks/index.f8059ffc.js"];
export const stylesheets = [];
export const fonts = [];
