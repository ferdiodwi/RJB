const workshopLocation = "Bondowoso, Jawa Timur";

const workshopServices = [
  {
    order: 0,
    title: "Tune Up Performance",
    description: "Cek kondisi mesin dan sesuaikan setelannya saat tarikan mulai berat, langsam tidak stabil, atau respons gas berubah.",
    image_url: "assets/images/hero-aerox.jpg",
  },
  {
    order: 1,
    title: "Bore Up Engine",
    description: "Bahas perubahan kapasitas mesin, pilihan piston dan silinder, serta penyesuaiannya untuk pemakaian harian atau balap.",
    image_url: "assets/images/forge/rjb-meja-rakit.webp",
  },
  {
    order: 2,
    title: "Electrical Kabelsetan",
    description: "Telusuri gangguan pengapian, starter, dan pengisian. Periksa serta rapikan jalur kabel sesuai kebutuhan motor.",
    image_url: "assets/images/project-vario.jpg",
  },
  {
    order: 3,
    title: "2 Tak & 4 Tak Setup",
    description: "Setelan karburator dan pengapian untuk 2 tak, serta pemeriksaan klep dan sistem bahan bakar untuk 4 tak, sesuai tipe mesin.",
    image_url: "assets/images/hero-drag-cutaway.webp",
  },
  {
    order: 4,
    title: "Custom Frame",
    description: "Rencanakan rangka, posisi mesin, dan titik dudukan komponen berdasarkan dimensi motor dan kebutuhan penggunaan.",
    image_url: "assets/images/project-drag.jpg",
  },
  {
    order: 5,
    title: "Full Racing Build",
    description: "Rencanakan mesin, transmisi, rangka, dan kelistrikan sebagai satu paket sesuai kelas dan target penggunaan di lintasan.",
    image_url: "assets/images/cta-track.jpg",
  },
];

export const site = {
  name: "Garasi RJB",
  slug: "garasi-rjb",
  whatsapp_number: "6281553033986",
  category: "Bengkel Performance & Modifikasi Motor",
  description:
    "Bengkel motor untuk servis berkala, kelistrikan, modifikasi mesin, dan persiapan balap.",
  preview_image_url: "assets/images/forge/rjb-meja-rakit.webp",
  pages: [
    {
      title: "GARASI RJB | Bengkel Performance & Modifikasi Motor",
      slug: "home",
      order: 0,
      is_home: true,
      meta_title: "GARASI RJB | Bengkel Performance & Modifikasi Motor",
      meta_description:
        "Servis berkala, perbaikan kelistrikan, bore-up, ECU tuning, dan setup balap di Garasi RJB.",
      sections: [
        {
          type: "Hero",
          order: 0,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi RJB",
              extra: {
                section_id: "top",
                location_label: workshopLocation,
              },
            },
          ],
        },
        {
          type: "Services",
          order: 2,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Layanan bengkel",
              description: "Perawatan, penyetelan, dan pengerjaan motor 2 tak dan 4 tak untuk harian maupun balap.",
              items: workshopServices,
            },
          ],
        },
        {
          type: "About",
          order: 3,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Tentang Garasi RJB",
              description:
                "Garasi RJB menangani perawatan, modifikasi mesin, dan persiapan balap untuk motor 2 tak dan 4 tak. Kami mulai dari kondisi motor dan tujuan pemakaian untuk menentukan setelan atau pengerjaan yang sesuai.",
              image_url: "assets/images/project-drag.jpg",
              extra: {
                image_alt: "Detail rangka dan mesin motor drag di bengkel",
                detail_image_url: "/assets/images/project-vario.jpg",
                detail_image_alt: "Motor Vario di area kerja bengkel",
                location_label: workshopLocation,
              },
            },
          ],
        },
        {
          type: "Projects",
          order: 4,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Proyek Garasi RJB",
              description: "Contoh pengerjaan motor harian, setup lintasan, dan build drag.",
            },
            {
              order: 1,
              title: "Drag Setup",
              subtitle: "Full Racing Build",
              description: "Motor drag berangka terbuka dengan pengerjaan mesin dan penyesuaian transmisi untuk lintasan lurus.",
              image_url: "assets/images/project-drag.jpg",
              extra: { image_alt: "Motor drag berangka terbuka dengan mesin beraksen ungu" },
            },
            {
              order: 2,
              title: "Aerox Track Build",
              subtitle: "Setup Lintasan",
              description: "Yamaha Aerox dengan ubahan mesin, penyesuaian ECU, dan suspensi untuk penggunaan harian dan lintasan.",
              image_url: "assets/images/hero-aerox.jpg",
              extra: { image_alt: "Yamaha Aerox hitam dengan aksen oranye di bengkel" },
            },
            {
              order: 3,
              title: "Vario Upgrade",
              subtitle: "Modifikasi Harian",
              description: "Honda Vario dengan peningkatan kapasitas mesin, perapian kelistrikan, dan penyetelan untuk pemakaian harian.",
              image_url: "assets/images/project-vario.jpg",
              extra: { image_alt: "Honda Vario hitam dilihat dari samping di dalam bengkel" },
            },
          ],
        },
        {
          type: "Contact",
          order: 5,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Konsultasikan kebutuhan motormu.",
              description: "Ceritakan kondisi motor atau rencana pengerjaannya. Kami bantu menentukan langkah awal yang sesuai.",
              extra: { location_label: workshopLocation },
              items: workshopServices,
            },
          ],
        },
        {
          type: "Footer",
          order: 6,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi RJB",
              subtitle: "© 2026 Garasi RJB. Seluruh hak cipta dilindungi.",
              description: "Bengkel motor 2 tak dan 4 tak untuk servis, modifikasi, dan persiapan balap.",
              extra: {
                section_id: "footer",
                wordmark: "GARASI",
                wordmark_second: "RJB",
              },
            },
            {
              order: 1,
              title: "Navigasi",
              items: [
                { order: 0, title: "Beranda", icon: "#top" },
                { order: 1, title: "Layanan", icon: "#layanan" },
                { order: 2, title: "Tentang", icon: "#tentang" },
              ],
            },
            {
              order: 2,
              title: "Galeri",
              items: [
                { order: 0, title: "Proyek", icon: "#galeri" },
                { order: 1, title: "Meja rakit", icon: "#meja-rakit" },
              ],
            },
            {
              order: 3,
              title: "Kontak",
              items: [
                { order: 0, title: "Chat WhatsApp", icon: "whatsapp" },
                { order: 1, title: "Lihat kontak", icon: "#kontak" },
              ],
            },
            {
              order: 4,
              title: "Lokasi",
              items: [
                { order: 0, title: workshopLocation },
              ],
            },
          ],
        },
      ],
    },
  ],
};
