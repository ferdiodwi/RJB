export const site = {
  name: "Garasi RJB",
  slug: "garasi-rjb",
  whatsapp_number: "6282228108805",
  category: "Bengkel Performance & Modifikasi Motor",
  description:
    "Bengkel motor untuk servis berkala, kelistrikan, modifikasi mesin, dan persiapan balap.",
  preview_image_url: "assets/images/project-drag.jpg",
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
          type: "Navbar",
          order: 1,
          is_active: true,
          blocks: [
            {
              order: 0,
              extra: {
                cta_label: "Kontak",
                cta_prefill: "Servis atau modifikasi motor",
                whatsapp_number: "",
              },
            },
          ],
        },
        {
          type: "Hero",
          order: 0,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi",
              subtitle: "RJB",
              image_url: "assets/images/project-drag.jpg",
              extra: {
                section_id: "top",
                cutaway_image_url: "/assets/images/hero-drag-cutaway.webp",
                image_alt: "Motor drag berangka terbuka di dalam bengkel",
              },
            },
          ],
        },
        {
          type: "Footer",
          order: 2,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi RJB",
              subtitle: "© 2026 Garasi RJB. Seluruh hak cipta dilindungi.",
              extra: {
                section_id: "kontak",
                wordmark: "GARASI",
                wordmark_second: "RJB",
              },
            },
            {
              order: 1,
              title: "Garasi RJB",
              items: [
                { order: 0, title: "Beranda", icon: "#top" },
                { order: 1, title: "Ilustrasi mesin", icon: "#ilustrasi-mesin" },
              ],
            },
            {
              order: 2,
              title: "Kontak",
              items: [
                { order: 0, title: "Chat WhatsApp", icon: "whatsapp" },
                { order: 1, title: "Kontak bengkel", icon: "#kontak" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
