<script lang="ts">
  import { onMount, onDestroy, getContext } from 'svelte';
  import { API_URL, getImageUrl, formatLinkUrl } from '$lib/config';
  import StaffTestimonialCarousel from '$lib/components/StaffTestimonialCarousel.svelte';
  import type { Readable } from 'svelte/store';

  const siteName = getContext<Readable<string>>('siteNameStore');

  interface HeaderConfig {
    title: string;
    subtitle: string;
    image_url: string | null;
    cta_link: string;
    status: 'active' | 'inactive';
  }

  interface QuickLink {
    id: number;
    title: string;
    url: string;
    icon?: string;
  }

  let headerData: HeaderConfig | null = null;
  let quickLinks: QuickLink[] = [];
  let loading = true;
  let error: string | null = null;
  let showAllLinks = false;
  const LINK_LIMIT = 8;
  $: visibleLinks = showAllLinks ? quickLinks : quickLinks.slice(0, LINK_LIMIT);
  $: hasMoreLinks = quickLinks.length > LINK_LIMIT;

  // Statistik kunjungan (card promosi)
  interface VisitorStats {
    totalViews: number;
    totalUniqueVisitors: number;
    viewsToday: number;
    uniqueVisitorsToday: number;
  }

  let visitorStats: VisitorStats | null = null;
  let displayed = { views: 0, unique: 0, today: 0 };

  function formatNumber(value: number): string {
    return value.toLocaleString('id-ID');
  }

  // Angka naik halus dari 0 ke nilai sebenarnya saat data tiba
  function animateCounters(stats: VisitorStats) {
    const duration = 1000;
    const start = performance.now();
    const targets = {
      views: stats.totalViews,
      unique: stats.totalUniqueVisitors,
      today: stats.viewsToday
    };

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      displayed = {
        views: Math.round(targets.views * eased),
        unique: Math.round(targets.unique * eased),
        today: Math.round(targets.today * eased)
      };
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function applyVisitorStats(data: VisitorStats, animate: boolean) {
    visitorStats = data;
    if (animate) {
      animateCounters(data);
    } else {
      displayed = {
        views: data.totalViews,
        unique: data.totalUniqueVisitors,
        today: data.viewsToday
      };
    }
  }

  function fetchVisitorStats(animate: boolean = false) {
    fetch(`${API_URL}/api/analytics/summary`)
      .then(res => (res.ok ? res.json() : null))
      .then((data: VisitorStats | null) => {
        if (data) applyVisitorStats(data, animate);
      })
      .catch(() => {
        /* analitik tidak kritis - card tidak ditampilkan bila gagal */
      });
  }

  let statsRefreshTimer: ReturnType<typeof setInterval> | null = null;

  onMount(async () => {
    fetchVisitorStats(true); // animasi count-up saat pertama tampil

    // Segarkan tiap 60 detik agar angka ikut update (mis. setelah admin mereset)
    statsRefreshTimer = setInterval(() => fetchVisitorStats(false), 60 * 1000);

    try {
      const [headerRes, linksRes] = await Promise.all([
        fetch(`${API_URL}/api/admin/public/header`),
        fetch(`${API_URL}/api/quick-links`)
      ]);
      
      if (headerRes.ok) {
        const data = await headerRes.json();
        if (data && data.status === 'active') headerData = data;
      }

      if (linksRes.ok) {
        quickLinks = await linksRes.json();
      }
    } catch (e: any) {
      error = e.message || 'Terjadi kesalahan saat memuat konten';
    } finally {
      loading = false;
    }
  });

  onDestroy(() => {
    if (statsRefreshTimer) clearInterval(statsRefreshTimer);
  });

  const getTitle = () => {
    return headerData?.title || 'Pendidikan Masa Depan, Mulai dari Sini.';
  };

  const getSubtitle = () => {
    return headerData?.subtitle || 'Mencetak generasi unggul yang siap menghadapi tantangan global dengan pendekatan modern dan inovatif.';
  };
</script>

<svelte:head>
  <title>Beranda - {$siteName}</title>
  <meta name="description" content="Selamat datang di {$siteName} - Pendidikan masa depan dimulai di sini." />
</svelte:head>

<!-- Hero Section -->
{#if loading}
  <section class="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 md:py-32 overflow-hidden rounded-xl shadow-2xl mb-12 flex items-center justify-center min-h-[500px]">
    <div class="text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
      <p class="text-xl">Memuat konten utama...</p>
    </div>
  </section>
{:else if error}
  <section class="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 md:py-32 overflow-hidden rounded-xl shadow-2xl mb-12">
    <div class="container mx-auto text-center px-4">
      <h1 class="text-3xl md:text-4xl font-bold mb-4">Gagal Memuat Konten</h1>
      <p class="text-lg mb-8">{error}</p>
      <div class="flex flex-col sm:flex-row justify-center gap-4">
        <a href="/tentang-kami" class="bg-white text-primary-700 hover:bg-primary-50 font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300">
          Kembali ke Beranda
        </a>
      </div>
    </div>
  </section>
{:else}
  <section class="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 md:py-32 overflow-hidden rounded-xl shadow-2xl mb-12">
    {#if headerData?.image_url}
      <img
        src={getImageUrl(headerData.image_url)}
        alt=""
        fetchpriority="high"
        class="absolute inset-0 w-full h-full object-cover opacity-20"
      />
    {/if}
    <div class="container mx-auto text-center relative z-10 px-4">
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight font-serif">
        {getTitle()}
      </h1>
      <p class="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
        {getSubtitle()}
      </p>
      <div class="flex flex-col sm:flex-row justify-center gap-4">
        <a href="/tentang-kami" class="bg-white text-primary-700 hover:bg-primary-50 font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300">
          Lihat Profil Sekolah
        </a>
        <a href="/galeri" class="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-700 font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300">
          Lihat Galeri
        </a>
      </div>
    </div>
  </section>
{/if}

<!-- Layanan Digital Section -->
{#if quickLinks.length > 0}
<section class="mb-12">
  <div class="flex items-end justify-between gap-4 mb-6">
    <div>
      <h2 class="text-2xl md:text-3xl font-bold text-primary-800 font-serif">Layanan Digital</h2>
      <p class="text-sm text-gray-500 mt-2">Akses cepat ke aplikasi dan layanan { $siteName }.</p>
    </div>
    <span class="hidden sm:inline-flex items-center text-xs font-medium text-primary-700 bg-primary-50 border border-primary-100 rounded-full px-3 py-1 whitespace-nowrap">
      {quickLinks.length} layanan
    </span>
  </div>

  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
    {#each visibleLinks as link (link.id)}
      <a
        href={formatLinkUrl(link.url)}
        target="_blank"
        rel="noopener noreferrer"
        class="group flex items-center gap-3 bg-white p-3 md:p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-primary-50/40 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
      >
        <div class="w-9 h-9 md:w-10 md:h-10 shrink-0 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </div>
        <div class="min-w-0 flex-1">
          <h3 class="text-sm md:text-base font-semibold text-gray-800 group-hover:text-primary-700 transition-colors leading-snug line-clamp-2">{link.title}</h3>
          <p class="hidden sm:block text-xs text-gray-500 mt-0.5">Buka layanan</p>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" class="hidden sm:block h-4 w-4 text-gray-300 group-hover:text-primary-500 shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </a>
    {/each}
  </div>

  {#if hasMoreLinks}
    <div class="mt-5 text-center">
      <button
        type="button"
        on:click={() => (showAllLinks = !showAllLinks)}
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary-200 bg-white text-primary-700 text-sm font-medium hover:bg-primary-50 hover:border-primary-300 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
        aria-expanded={showAllLinks}
      >
        {#if showAllLinks}
          Sembunyikan
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
        {:else}
          Lihat semua layanan ({quickLinks.length})
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        {/if}
      </button>
    </div>
  {/if}
</section>
{/if}

<!-- Staff Testimonial Carousel -->
<StaffTestimonialCarousel />



<!-- Visitor Stats Card (promosi kunjungan) -->
{#if visitorStats}
<section class="mb-12">
  <div class="relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 p-8 md:p-10 text-white">
    <div class="absolute -top-16 -right-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-20 -left-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="relative flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
      <div class="max-w-xl">
        <span class="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Statistik Kunjungan
        </span>
        <h2 class="text-3xl md:text-4xl font-bold mt-4 mb-3 font-serif leading-tight">
          Terima Kasih Telah Berkunjung!
        </h2>
        <p class="text-primary-100 leading-relaxed">
          Ribuan pengunjung telah membaca kabar dan menjelajahi halaman ini. Jadilah bagian dari komunitas kami dan ikuti perkembangan terbaru setiap hari.
        </p>
        <a href="/blog" class="mt-5 inline-block bg-white text-primary-700 font-bold py-2.5 px-6 rounded-full shadow-lg hover:bg-primary-50 transition-all duration-300">
          Baca Kabar Terbaru 
        </a>
      </div>

      <div class="grid grid-cols-3 gap-3 md:gap-5 flex-shrink-0">
        <div class="bg-white/10 border border-white/15 rounded-xl p-4 md:p-5 text-center backdrop-blur-sm min-w-[96px] md:min-w-[140px]">
          <p class="text-2xl md:text-4xl font-bold tabular-nums">{formatNumber(displayed.views)}</p>
          <p class="text-[11px] md:text-sm text-primary-100 mt-1">Total Kunjungan</p>
        </div>
        <div class="bg-white/10 border border-white/15 rounded-xl p-4 md:p-5 text-center backdrop-blur-sm min-w-[96px] md:min-w-[140px]">
          <p class="text-2xl md:text-4xl font-bold tabular-nums">{formatNumber(displayed.unique)}</p>
          <p class="text-[11px] md:text-sm text-primary-100 mt-1">Pengunjung Unik</p>
        </div>
        <div class="bg-emerald-400/90 border border-emerald-300/50 rounded-xl p-4 md:p-5 text-center backdrop-blur-sm min-w-[96px] md:min-w-[140px]">
          <p class="text-2xl md:text-4xl font-bold text-white tabular-nums">{formatNumber(displayed.today)}</p>
          <p class="text-[11px] md:text-sm text-emerald-50 mt-1">Hari Ini</p>
        </div>
      </div>
    </div>
  </div>
</section>
{/if}

<!-- Call to Action (Updated to use dynamic link for registration) -->
<section class="bg-gradient-to-r from-primary-500 to-primary-600 p-10 rounded-2xl text-center shadow-2xl mb-12">
  <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">Bergabunglah Bersama Kami!</h2>
  <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">Daftarkan putra/putri Anda dan jadilah bagian dari komunitas Sekolah Modern yang inovatif.</p>
  <a href={headerData?.cta_link || '/register'} class="bg-white text-primary-700 hover:bg-primary-50 font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-300 inline-block">
    Daftar Sekarang
  </a>
</section>
