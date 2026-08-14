const serviceItems = document.querySelectorAll('.service-item');

if (serviceItems.length) {
  const serviceMap = {
    clarity: {
      tag: 'Website',
      title: 'Pembuatan Website Baru',
      text: 'Membangun website profesional yang dirancang strategis, fokus pada kemudahan penggunaan, dan konversi agar bisnis Anda terlihat kredibel dan siap bersaing secara digital.',
      points: [
        'Website UMKM dengan fitur WhatsApp',
        'Website company profile',
        'Website katalog produk',
        'Website event atau seminar',
        'Website personal branding',
        'Website toko online'
      ],
      ctaLabel: 'Cakupan Hasil Layanan',
      ctaText: 'Website siap online dengan desain profesional dan mudah digunakan.',
      ctaButton: 'Mulai Proyek Anda',
      image: 'assets/images/layanan/layanan-pembuatan-website.webp'
    },
    structure: {
      tag: 'Optimasi',
      title: 'Optimasi Website',
      text: 'Meningkatkan performa website dari sisi struktur, tampilan, kecepatan, hingga alur konversi agar lebih efektif menarik dan mengubah pengunjung menjadi pelanggan.',
      points: ['Audit struktur halaman', 'Perbaikan tampilan & navigasi', 'Optimasi SEO halaman', 'Revisi struktur homepage', 'Riset kata kunci potensial', 'Optimasi kecepatan website'],
      ctaLabel: 'Cakupan Hasil Layanan',
      ctaText: 'Rekomendasi perbaikan untuk meningkatkan performa website.',
      ctaButton: 'Optimalkan Sekarang',
      image: 'assets/images/layanan/layanan-optimasi-seo.webp'
    },
    conversion: {
      tag: 'Desain Visual',
      title: 'Desain Visual Media Sosial',
      text: 'Membuat desain visual yang konsisten dan profesional untuk memperkuat identitas brand serta meningkatkan daya tarik konten di berbagai platform digital.',
      points: ['Desain feed Instagram', 'Desain konten promosi', 'Banner campaign', 'Template konten siap pakai', 'Desain visual untuk katalog produk', 'Desain infografis'],
      ctaLabel: 'Cakupan Hasil Layanan',
      ctaText: 'Template konten siap pakai untuk memperkuat brand Anda.',
      ctaButton: 'Tingkatkan Visual Brand',
      image: 'assets/images/layanan/layanan-desain-media-sosial.webp'
    },
    performance: {
      tag: 'Marketing',
      title: 'Materi Promosi dan Pemasaran',
      text: 'Merancang materi promosi yang komunikatif dan strategis untuk mendukung aktivitas pemasaran online maupun offline agar pesan bisnis tersampaikan dengan jelas dan menarik.',
      points: ['Brosur digital', 'Poster promosi', 'Materi iklan digital', 'Flyer promosi', 'Desain katalog produk', 'Influencer campaign'],
      ctaLabel: 'Cakupan Hasil Layanan',
      ctaText: 'Aset materi iklan digital siap pakai untuk kampanye promosi.',
      ctaButton: 'Buat Materi Promosi',
      image: 'assets/images/layanan/layanan-sosial-media-marketing.webp'
    },
    analytics: {
      tag: 'Konsultansi',
      title: 'Konsultasi Bisnis Digital',
      text: 'Sesi strategis untuk membantu Anda memahami arah pengembangan digital, mulai dari perencanaan website hingga strategi pertumbuhan yang ingin dicapai.',
      points: ['Audit jejak digital', 'Perencanaan blueprint website', 'Strategi roadmap digital', 'Perencanaan struktur konten', 'Rencana pengembangan fitur website', 'Sesi konsultasi strategi positioning'],
      ctaLabel: 'Cakupan Hasil Layanan',
      ctaText: 'Roadmap pengembangan digital yang jelas untuk bisnis Anda.',
      ctaButton: 'Jadwalkan Konsultasi',
      image: 'assets/images/layanan/layanan-konsultan-digital.webp'
    }
  };

  const tagNode = document.querySelector('#serviceTag');
  const titleNode = document.querySelector('#serviceTitle');
  const pointsNode = document.querySelector('#servicePoints');
  const ctaTextNode = document.querySelector('#serviceCtaText');
  const ctaButtonNode = document.querySelector('#serviceCtaButton');

  const updateService = (key) => {
    const data = serviceMap[key];
    if (!data) return;

    if (tagNode) tagNode.textContent = data.tag;
    if (titleNode) titleNode.textContent = data.title;

    if (pointsNode) {
      pointsNode.innerHTML = '';
      data.points.forEach((point) => {
        const item = document.createElement('li');
        item.textContent = point;
        pointsNode.appendChild(item);
      });
    }

    if (ctaTextNode) ctaTextNode.textContent = data.ctaText;
    if (ctaButtonNode) ctaButtonNode.textContent = data.ctaButton;
  };

  serviceItems.forEach((item) => {
    item.addEventListener('click', () => {
      serviceItems.forEach((node) => {
        node.classList.remove('active');
        node.setAttribute('aria-selected', 'false');
      });

      item.classList.add('active');
      item.setAttribute('aria-selected', 'true');
      updateService(item.dataset.service);
    });
  });
}
