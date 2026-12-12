import { c as create_ssr_component, g as getContext, a as subscribe, o as onDestroy, e as escape, d as each, v as validate_component, b as add_attribute } from "../../chunks/ssr.js";
const formatLinkUrl = (url) => {
  if (!url)
    return "";
  if (url.startsWith("http") || url.startsWith("/") || url.startsWith("#"))
    return url;
  return `https://${url}`;
};
const StaffTestimonialCarousel_svelte_svelte_type_style_lang = "";
const css = {
  code: "@keyframes svelte-t9v6lk-fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.animate-fade-in.svelte-t9v6lk{animation:svelte-t9v6lk-fadeIn 0.5s ease-out forwards}@media(prefers-reduced-motion: reduce){.animate-fade-in.svelte-t9v6lk{animation:none;opacity:1;transform:none}}",
  map: null
};
const StaffTestimonialCarousel = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let testimonials = [];
  $$result.css.add(css);
  return `${testimonials.length > 0 ? `<section class="py-16 bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl mb-12"><div class="container mx-auto px-4"><div class="text-center mb-10" data-svelte-h="svelte-1psrcth"><h2 class="text-3xl font-bold text-primary-800 font-serif">Testimoni Guru &amp; Stap Kami</h2> <div class="h-1 w-20 bg-primary-500 mx-auto mt-4 rounded-full"></div> <p class="text-gray-600 mt-3 max-w-2xl mx-auto">Kata-kata inspiratif dari para pendidik dan tenaga kependidikan kami</p></div> ${`<div class="flex justify-center items-center h-64" data-svelte-h="svelte-171b8jl"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>`}</div></section>` : ``}`;
});
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $siteName, $$unsubscribe_siteName;
  const siteName = getContext("siteNameStore");
  $$unsubscribe_siteName = subscribe(siteName, (value) => $siteName = value);
  let quickLinks = [];
  onDestroy(() => {
  });
  $$unsubscribe_siteName();
  return `${$$result.head += `<!-- HEAD_svelte-ojklml_START -->${$$result.title = `<title>Beranda - ${escape($siteName)}</title>`, ""}<meta name="description" content="${"Selamat datang di " + escape($siteName, true) + " - Pendidikan masa depan dimulai di sini."}"><!-- HEAD_svelte-ojklml_END -->`, ""}  ${`<section class="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 md:py-32 overflow-hidden rounded-xl shadow-2xl mb-12 flex items-center justify-center min-h-[500px]" data-svelte-h="svelte-14zuvgp"><div class="text-center"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div> <p class="text-xl">Memuat konten utama...</p></div></section>`}  ${quickLinks.length > 0 ? `<section class="mb-12"><div class="text-center mb-10" data-svelte-h="svelte-1jqgd85"><h2 class="text-3xl font-bold text-primary-800 font-serif">Layanan Digital</h2> <div class="h-1 w-20 bg-primary-500 mx-auto mt-4 rounded-full"></div></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${each(quickLinks, (link) => {
    return `<a${add_attribute("href", formatLinkUrl(link.url), 0)} target="_blank" rel="noopener noreferrer" class="group bg-white p-6 rounded-2xl border border-primary-50 hover:border-primary-300 transition-colors duration-300 flex items-center"><div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300" data-svelte-h="svelte-1j7bnbb"><svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></div> <div><h3 class="font-bold text-primary-800 group-hover:text-primary-600 transition-colors">${escape(link.title)}</h3> <p class="text-sm text-gray-500" data-svelte-h="svelte-1tcd5y6">Klik untuk membuka layanan </p></div> </a>`;
  })}</div></section>` : ``}  ${validate_component(StaffTestimonialCarousel, "StaffTestimonialCarousel").$$render($$result, {}, {}, {})}  ${``}  <section class="bg-gradient-to-r from-primary-500 to-primary-600 p-10 rounded-2xl text-center shadow-2xl mb-12"><h2 class="text-3xl md:text-4xl font-bold text-white mb-6" data-svelte-h="svelte-1jonvp5">Bergabunglah Bersama Kami!</h2> <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto" data-svelte-h="svelte-ws05zk">Daftarkan putra/putri Anda dan jadilah bagian dari komunitas Sekolah Modern yang inovatif.</p> <a${add_attribute("href", "/register", 0)} class="bg-white text-primary-700 hover:bg-primary-50 font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-300 inline-block">Daftar Sekarang</a></section>`;
});
export {
  Page as default
};
