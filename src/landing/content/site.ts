export const site = {
  name: "Garasi RJB",
  slug: "garasi-rjb",
  category: "Bengkel Performance & Modifikasi Motor",
  description:
    "Workshop spesialis service berkala, peningkatan performa mesin, bore up, ECU tuning, dyno test, dan racing setup motor.",
  preview_image_url: "assets/images/hero-aerox.jpg",
  pages: [
    {
      title: "GARASI RJB | Bengkel Performance & Modifikasi Motor",
      slug: "home",
      order: 0,
      is_home: true,
      meta_title: "GARASI RJB | Bengkel Performance & Modifikasi Motor",
      meta_description:
        "Workshop spesialis service, peningkatan performa mesin, ECU tuning, dyno test, dan racing setup untuk kebutuhan harian maupun kompetisi.",
      sections: [
        {
          type: "Navbar",
          order: 0,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi RJB",
              image_url: "assets/images/logo.png",
              extra: {
                home_href: "#top",
                active_href: "#top",
                logo_alt: "Logo Garasi RJB",
                cta_label: "Konsultasi WhatsApp",
                cta_prefill: "Konsultasi Servis & Modifikasi",
                whatsapp_number: "",
                menu_label: "Menu",
                menu_open_aria: "Buka menu navigasi",
                menu_close_aria: "Tutup menu navigasi",
              },
              items: [
                { order: 0, title: "Beranda", icon: "#top" },
                { order: 1, title: "Layanan", icon: "#layanan" },
                { order: 2, title: "Proyek", icon: "#project" },
                { order: 3, title: "Ruang dyno", icon: "#tentang" },
                { order: 4, title: "Kontak", icon: "#kontak" },
              ],
            },
          ],
        },
        {
          type: "Hero",
          order: 1,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Servis motor",
              subtitle: "& modifikasi.",
              description:
                "Dari tune-up motor harian sampai setelan mesin untuk lintasan. Pilih pengerjaan sesuai motor dan cara kamu berkendara.",
              image_url: "assets/images/hero-aerox.jpg",
              extra: {
                section_id: "top",
                whatsapp_number: "",
                cta_prefill: "Konsultasi Performance & Modifikasi Motor",
                primary_cta_label: "Jelajahi layanan",
                secondary_cta_label: "Aerox · Lihat proyek",
                secondary_cta_href: "#project",
                image_alt: "Yamaha Aerox modifikasi performa di paddock Garasi RJB",
              },
              items: [
                {
                  order: 0,
                  icon: "calendar",
                  title: "10+ [Contoh]",
                  description: "Tahun Pengalaman",
                },
                {
                  order: 1,
                  icon: "bike",
                  title: "500+ [Contoh]",
                  description: "Motor Ditangani",
                },
                {
                  order: 2,
                  icon: "dyno",
                  title: "Dyno & Tune Up",
                  description: "Dengan alat profesional",
                },
                {
                  order: 3,
                  icon: "flag",
                  title: "Spesialis setup balap",
                  description: "Untuk harian dan kompetisi",
                },
              ],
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
              subtitle: "LAYANAN KAMI",
              description:
                "Pilih layanan untuk melihat bagian yang diperiksa, disetel, atau diganti.",
              extra: {
                section_id: "layanan",
                whatsapp_number: "",
                modal_cta_label: "Booking via WhatsApp",
                close_aria: "Tutup detail layanan",
              },
            },
            {
              order: 1,
              title: "Servis berkala & tune-up",
              subtitle: "Perawatan Harian & Tune Up",
              description:
                "Untuk perawatan rutin atau saat tarikan terasa berat. Pemeriksaan menyesuaikan tipe dan kondisi motor.",
              icon: "wrench",
              extra: {
                duration: "Estimasi 1 - 2 Jam",
                price_estimate: "[Contoh] Mulai Rp 120.000",
              },
              items: [
                { order: 0, title: "Pembersihan ruang bakar & throttle body" },
                { order: 1, title: "Pemeriksaan celah klep dan tekanan kompresi" },
                { order: 2, title: "Servis CVT, kampas, dan kelistrikan dasar" },
              ],
            },
            {
              order: 2,
              title: "Modifikasi mesin",
              subtitle: "Custom Spek & Porting",
              description:
                "Bahas karakter mesin yang kamu inginkan, komponen yang sudah terpasang, dan anggaran pengerjaan.",
              icon: "engine",
              extra: {
                duration: "Estimasi 2 - 4 Hari",
                price_estimate: "[Contoh] Konsultasi Spek",
              },
              items: [
                { order: 0, title: "Porting polish head & papas noken as" },
                { order: 1, title: "Penyesuaian rasio kompresi harian / touring" },
                { order: 2, title: "Blueprint perakitan sesuai torsi standar" },
              ],
            },
            {
              order: 3,
              title: "ECU Tuning",
              subtitle: "Remap & Standalone ECU",
              description:
                "Penyetelan ECU untuk menyesuaikan pasokan bahan bakar dan pengapian dengan konfigurasi mesin.",
              icon: "ecu",
              extra: {
                duration: "Estimasi 2 - 3 Jam",
                price_estimate: "[Contoh] Mulai Rp 350.000",
              },
              items: [
                { order: 0, title: "Penyetelan pengapian dan pemetaan bahan bakar" },
                { order: 1, title: "Penyesuaian limiter RPM & respon gas" },
                { order: 2, title: "Datalogging sensor untuk stabilitas suhu" },
              ],
            },
            {
              order: 4,
              title: "Bore-up",
              subtitle: "Upgrade Kapasitas Mesin",
              description:
                "Perubahan kapasitas mesin melalui penggantian piston dan penyesuaian blok silinder.",
              icon: "piston",
              extra: {
                duration: "Estimasi 2 - 5 Hari",
                price_estimate: "[Contoh] Paket Harian / Touring",
              },
              items: [
                { order: 0, title: "Pemilihan blok, piston forged, dan ring presisi" },
                { order: 1, title: "Upgrade injektor & pendinginan mesin" },
                { order: 2, title: "Running-in dan final tuning pasca rakit" },
              ],
            },
            {
              order: 5,
              title: "Dyno test",
              subtitle: "Pengujian Daya & Torsi Terukur",
              description:
                "Ukur tenaga dan torsi pada berbagai putaran mesin, lalu baca hasilnya dalam satu grafik.",
              icon: "dyno",
              extra: {
                duration: "Estimasi 1 - 2 Jam",
                price_estimate: "[Contoh] Per Sesi / Paket Run",
              },
              items: [
                { order: 0, title: "Grafik horsepower (HP) & torsi real-time" },
                { order: 1, title: "Pembacaan AFR (Air Fuel Ratio) tiap RPM" },
                { order: 2, title: "Komparasi sebelum & sesudah upgrade" },
              ],
            },
            {
              order: 6,
              title: "Setup balap",
              subtitle: "Track Day, Road Race & Drag",
              description:
                "Setting motor untuk kebutuhan balap, drag, maupun track day.",
              icon: "racing",
              extra: {
                duration: "Sesuai Target Event",
                price_estimate: "[Contoh] Custom Race Quote",
              },
              items: [
                { order: 0, title: "Setup suspensi, preload, dan rebound" },
                { order: 1, title: "Racikan final gear & transmisi lintasan" },
                { order: 2, title: "Wiring harness ringan & kelistrikan balap" },
              ],
            },
          ],
        },
        {
          type: "Projects",
          order: 3,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Proyek garasi",
              subtitle: "PROJECT UNGGULAN",
              description:
                "Beberapa project pilihan dengan berbagai kebutuhan performa, harian hingga racing.",
              extra: {
                section_id: "project",
                whatsapp_number: "",
                modal_cta_label: "Konsultasi Build Serupa",
                close_aria: "Tutup detail project",
              },
            },
            {
              order: 1,
              title: "Aerox Track Build",
              subtitle: "Upgrade performa & setup track",
              description:
                "Build matic performa harian-lintasan dengan ubahan sektor mesin, suspensi tabung, dan remap ECU terukur di mesin dyno.",
              image_url: "assets/images/project-aerox.jpg",
              extra: {
                image_alt: "Aerox Track Build garapan Garasi RJB di paddock stand",
              },
              items: [
                { order: 0, title: "Paket bore up harian & porting head" },
                { order: 1, title: "Remap ECU & setting kirian akselerasi" },
                { order: 2, title: "Knalpot racing stainless & suspensi belakang" },
              ],
            },
            {
              order: 2,
              title: "Vario Upgrade",
              subtitle: "Bore up, ECU tuning & final setting",
              description:
                "Ubahan stealth daily sleeper dengan peningkatan kapasitas mesin, perapian kelistrikan, dan penyetelan karakter tenaga bawah hingga atas.",
              image_url: "assets/images/project-vario.jpg",
              extra: {
                image_alt: "Honda Vario modifikasi stealth hitam dengan aksen oranye di Garasi RJB",
              },
              items: [
                { order: 0, title: "Blok & piston oversize dengan kompresi aman" },
                { order: 1, title: "Optimalisasi mapping bahan bakar & pengapian" },
                { order: 2, title: "Pengecekan kelistrikan fullwave & kiprok" },
              ],
            },
            {
              order: 3,
              title: "Drag Setup",
              subtitle: "Engine build & racing setup",
              description:
                "Rancang bangun unit kompetisi khusus lintasan lurus dengan pengurangan bobot rangka, setel rasio gigi, dan tuning dyno presisi.",
              image_url: "assets/images/project-drag.jpg",
              extra: {
                image_alt: "Motor drag setup hasil garapan Garasi RJB di workshop",
              },
              items: [
                { order: 0, title: "Full engine build & noken as kompetisi" },
                { order: 1, title: "Knalpot custom riset kurva torsi atas" },
                { order: 2, title: "Wiring minimalis & setting pengapian balap" },
              ],
            },
          ],
        },
        {
          type: "About",
          order: 4,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Di ruang dyno",
              description: "Grafik dyno memperlihatkan perubahan tenaga dan torsi di tiap putaran mesin. Dari situ, mekanik bisa membandingkan karakter motor sebelum dan sesudah penyetelan.",
              image_url: "assets/images/about-dyno.jpg",
              extra: {
                section_id: "tentang",
                image_alt: "Teknisi Garasi RJB membaca grafik dyno tuning dan uji motor di ruang dyno",
              },
              items: [
                {
                  order: 0,
                  title: "Pengerjaan presisi",
                  description: "dengan standar workshop profesional.",
                },
                {
                  order: 1,
                  title: "Mekanik berpengalaman",
                  description: "di dunia performance & racing.",
                },
                {
                  order: 2,
                  title: "Alat lengkap",
                  description: "seperti dyno, tuning tools, dan peralatan fabrikasi.",
                },
                {
                  order: 3,
                  title: "Konsultasi sesuai kebutuhan",
                  description: "motor harian, touring, maupun balap.",
                },
              ],
            },
          ],
        },
        {
          type: "Testimonials",
          order: 5,
          is_active: false,
          blocks: [
            {
              order: 0,
              title: "APA KATA MEREKA?",
              description:
                "Kepercayaan pelanggan adalah bukti kualitas layanan kami.",
              extra: {
                section_id: "testimoni",
                placeholder_label: "[Contoh Testimoni]",
              },
            },
            {
              order: 1,
              title: "Rizky Pratama",
              subtitle: "Pengguna Aerox [Contoh]",
              description:
                "Hasil tuning di Garasi RJB bener-bener kerasa, tarikan lebih responsif dan setting-nya rapi. Recommended!",
            },
            {
              order: 2,
              title: "Dimas Arief",
              subtitle: "Pengguna Vario [Contoh]",
              description:
                "Pengerjaan rapi, komunikatif, dan sesuai target yang saya mau. Motor jadi enak dipakai harian.",
            },
            {
              order: 3,
              title: "Fajar Nugroho",
              subtitle: "Pembalap Lokal [Contoh]",
              description:
                "Setup balapnya mantap, motor jadi lebih stabil dan konsisten di lintasan. Garasi RJB emang bisa diandalkan.",
            },
          ],
        },
        {
          type: "OrderCta",
          order: 6,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Konsultasi bengkel",
              description:
                "Sebutkan tipe motor, keluhan, dan rencana pengerjaan saat menghubungi bengkel.",
              image_url: "assets/images/cta-track.jpg",
              extra: {
                section_id: "kontak",
                unavailable_label: "Reservasi online belum tersedia.",
                whatsapp_number: "",
                cta_prefill: "Konsultasi Upgrade Performa Motor",
                cta_label: "Konsultasi via WhatsApp",
                image_alt: "Tikungan aspal sirkuit balap dengan kerb merah putih",
              },
            },
          ],
        },
        {
          type: "Footer",
          order: 7,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi RJB",
              subtitle: "© 2026 Garasi RJB. Seluruh hak cipta dilindungi.",
              image_url: "assets/images/logo.png",
              extra: {
                home_href: "#top",
                logo_alt: "Logo Garasi RJB",
              },
            },
            {
              order: 1,
              title: "Navigasi",
              items: [
                { order: 0, title: "Beranda", icon: "#top" },
                { order: 1, title: "Layanan", icon: "#layanan" },
                { order: 2, title: "Proyek", icon: "#project" },
                { order: 3, title: "Ruang dyno", icon: "#tentang" },
                { order: 4, title: "Kontak", icon: "#kontak" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
