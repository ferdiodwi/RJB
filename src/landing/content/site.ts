const brand = "Garasi RJB";
const phone = "6281553033986";
const consultationTopic = "Servis atau modifikasi motor";
const workbenchImage = "assets/images/forge/rjb-meja-rakit.webp";
const workshopLocation = "Bondowoso, Jawa Timur";

const workshopServices = [
  {
    order: 0,
    title: "Tune Up Performance",
    description: "Pemeriksaan dan penyetelan mesin saat tarikan terasa berat, langsam tidak stabil, atau respons gas berubah.",
    image_url: "assets/images/workshop/tune-up-performance-kopling.webp",
  },
  {
    order: 1,
    title: "Bore Up Engine",
    description: "Kami ukur dan cek kondisi mesin sebelum menentukan ukuran piston, pengerjaan silinder, dan penyesuaian untuk harian atau balap.",
    image_url: "assets/images/workshop/bore-up-engine-pengukuran.webp",
  },
  {
    order: 2,
    title: "Custom Wiring",
    description: "Pembuatan dan perapian jalur kabel sesuai rangka, penempatan komponen, dan kebutuhan pengapian, starter, serta pengisian motor.",
    image_url: "assets/images/workshop/custom-wiring.webp",
  },
  {
    order: 3,
    title: "2 Tak & 4 Tak Setup",
    description: "Setelan karburator dan pengapian untuk 2 tak, serta pemeriksaan klep dan sistem bahan bakar untuk 4 tak, sesuai tipe mesin.",
    image_url: "assets/images/workshop/2-tak-4-tak-setup-motor.webp",
  },
  {
    order: 4,
    title: "Custom Frame",
    description: "Rencanakan rangka, posisi mesin, dan titik dudukan komponen berdasarkan dimensi motor dan kebutuhan penggunaan.",
    image_url: "assets/images/workshop/custom-frame.webp",
  },
  {
    order: 5,
    title: "Full Racing Build",
    description: "Rencanakan mesin, kopling, transmisi, rangka, dan kelistrikan sebagai satu paket sesuai kelas dan target penggunaan di lintasan.",
    image_url: "assets/images/workshop/full-racing-build.webp",
  },
].map((service) => ({
  ...service,
  extra: { consultation_label: `Konsultasi ${service.title} via WhatsApp` },
}));

const forgeServices = [
  {
    order: 2, icon: "service", title: "Servis motor", subtitle: "Servis",
    description: "Perawatan berkala dan pemeriksaan kondisi komponen mesin.",
    extra: { headline_top: "Servis rutin.", headline_middle: "Motor siap", headline_bottom: "dipakai." },
  },
  {
    order: 3, icon: "engine", title: "Modifikasi mesin", subtitle: "Modifikasi",
    description: "Sesuaikan pengerjaan mesin dengan kebutuhan motormu.",
    extra: { headline_top: "Rawat mesin.", headline_middle: "Bangun", headline_bottom: "performa." },
  },
  {
    order: 4, icon: "tune", title: "Tune-up motor", subtitle: "Tune-up",
    description: "Pemeriksaan dan penyetelan mesin sesuai tipe serta kondisinya.",
    extra: { headline_top: "Setel mesin.", headline_middle: "Tarikan lebih", headline_bottom: "responsif." },
  },
  {
    order: 5, icon: "race", title: "Setup balap", subtitle: "Balap",
    description: "Bahas karakter mesin dan penyesuaiannya untuk kebutuhan lintasan.",
    extra: { headline_top: "Setup balap.", headline_middle: "Siap turun", headline_bottom: "ke lintasan." },
  },
];

const forgeParts = [
  { order: 0, icon: "cylinder", title: "Blok silinder", description: "Kondisi dinding silinder dan ukuran piston jadi pertimbangan saat menentukan pengerjaan mesin." },
  { order: 1, icon: "head", title: "Kepala silinder", description: "Ruang bakar, dudukan klep, dan saluran masuk serta buang diperiksa sesuai kondisi mesin." },
  { order: 2, icon: "piston", title: "Piston", description: "Ukuran piston disesuaikan dengan silinder, kapasitas, dan kebutuhan pemakaian motor." },
  { order: 3, icon: "cam", title: "Noken as", description: "Profil noken as memengaruhi bukaan klep dan karakter tenaga pada mesin 4 tak." },
  { order: 4, icon: "valves", title: "Klep", description: "Pada mesin 4 tak, celah klep diperiksa dan disetel sesuai spesifikasi motornya." },
  { order: 5, icon: "caliper", title: "Jangka sorong", description: "Alat ukur untuk memeriksa dimensi komponen sebelum menentukan penggantian atau penyetelan." },
  { order: 6, icon: "ratchet", title: "Kunci ratchet", description: "Dipakai untuk membuka dan memasang baut saat komponen dibongkar atau diperiksa." },
];

export const site = {
  name: brand,
  slug: "garasi-rjb",
  whatsapp_number: phone,
  category: "Bengkel Performance & Modifikasi Motor",
  description:
    "Bengkel motor untuk servis berkala, kelistrikan, modifikasi mesin, dan persiapan balap.",
  preview_image_url: workbenchImage,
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
              title: brand,
              subtitle: "Bengkel performance",
              description: "Servis, modifikasi mesin, dan tuning motor 2 tak & 4 tak. Dari pemakaian harian hingga persiapan balap.",
              image_url: workbenchImage,
              extra: {
                section_id: "top",
                location_label: workshopLocation,
                whatsapp_number: phone,
                consultation_topic: consultationTopic,
                image_alt: "Meja rakit dengan blok silinder, kepala silinder, piston, dan alat kerja",
                navigation_label: "Navigasi utama",
                home_link: "Beranda",
                services_link: "Layanan",
                about_link: "Tentang",
                projects_link: "Proyek",
                contact_link: "Hubungi Kami",
                consultation_cta: "Konsultasi Motor",
                services_cta: "Lihat Layanan",
                whatsapp_cta: "Diskusikan kebutuhanmu",
                picker_label: "Apa kebutuhan motormu?",
                selection_label: "Layanan pilihan",
                discuss_cta: "Diskusikan",
                splash_brand: "GARASI RJB.",
                skip_intro: "Lewati intro",
              },
            },
            {
              order: 1,
              title: "Komponen meja rakit",
              items: forgeParts,
            },
            ...forgeServices,
          ],
        },
        {
          type: "Services",
          order: 1,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Layanan bengkel",
              description: "Perawatan, penyetelan, dan pengerjaan motor 2 tak dan 4 tak untuk harian maupun balap.",
              extra: {
                whatsapp_number: phone,
                consultation_topic: "Layanan bengkel",
                consultation_button: "Konsultasi",
              },
            },
            ...workshopServices.map((service) => ({ ...service, order: service.order + 1 })),
          ],
        },
        {
          type: "About",
          order: 2,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Tentang Garasi RJB",
              description:
                "Garasi RJB menangani perawatan, modifikasi mesin, dan persiapan balap untuk motor 2 tak dan 4 tak. Kami mulai dari kondisi motor dan tujuan pemakaian untuk menentukan setelan atau pengerjaan yang sesuai.",
              image_url: "assets/images/workshop/tentang-garasi-rjb.webp",
              extra: {
                location_title: "Lokasi bengkel",
                image_alt: "Motor merah terparkir di tepi jalan dengan pepohonan di belakangnya",
                location_label: workshopLocation,
              },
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
              title: "Proyek Garasi RJB",
              description: "Galeri restorasi, perakitan, dan modifikasi mesin Garasi RJB.",
              extra: {
                previous_label: "Geser ke kiri",
                next_label: "Geser ke kanan",
                gallery_label: "Galeri proyek, bisa digeser ke samping",
              },
            },
            {
              order: 1,
              title: "Yamaha Touch 125",
              subtitle: "Restorasi & Tune Up",
              description: "Restorasi menyeluruh pada Yamaha Touch 125, dilanjutkan dengan tune-up untuk merapikan respons mesin dan mengembalikan kenyamanan berkendara.",
              image_url: "assets/images/workshop/2-tak-4-tak-setup-motor.webp",
              extra: { image_alt: "Yamaha Touch 125 hitam dengan grafis biru dan putih" },
            },
            {
              order: 2,
              title: "Honda GL 100",
              subtitle: "Restorasi & Modifikasi",
              description: "Restorasi tampilan klasik, modifikasi komponen, dan bore-up untuk menambah kapasitas mesin. Noken as custom disesuaikan dengan karakter tenaga yang diinginkan.",
              image_url: "assets/images/workshop/honda-klasik-biru-restorasi.webp",
              extra: { image_alt: "Honda GL 100 bertangki dan berpelek biru, dilihat dari samping" },
            },
            {
              order: 3,
              title: "Honda Win 100",
              subtitle: "Penataan Bodi & Wiring",
              description: "Penataan dudukan bodi dan perapian jalur kabel mengikuti rangka serta posisi komponen kelistrikan Honda Win 100.",
              image_url: "assets/images/workshop/custom-frame.webp",
              extra: { image_alt: "Honda Win 100 dengan rangka terbuka dan spakbor depan putih" },
            },
            {
              order: 4,
              title: "Honda Supra Fit New",
              subtitle: "Modifikasi Mesin",
              description: "Bore-up dan stroke-up untuk menambah kapasitas mesin, disertai noken as custom untuk menyesuaikan karakter tenaga.",
              image_url: "assets/images/workshop/tentang-garasi-rjb.webp",
              extra: {
                image_alt: "Honda Supra Fit New merah terparkir di tepi jalan",
                image_position: "center 92%",
              },
            },
            {
              order: 5,
              title: "Honda Supra X 125",
              subtitle: "Konversi Injeksi",
              description: "Konversi sistem bahan bakar ke injeksi, penataan ulang jalur kabel bodi, dan penyetelan pengapian sesuai konfigurasi mesin.",
              image_url: "assets/images/workshop/honda-supra-x-125-injeksi.webp",
              extra: {
                image_alt: "Honda Supra X 125 dengan panel bodi terbuka dan jalur kabel terlihat",
                image_position: "center 68%",
              },
            },
            {
              order: 6,
              title: "Honda Supra X 125",
              subtitle: "Bore Up & Noken As Custom",
              description: "Bore-up untuk menambah kapasitas mesin, dipadukan dengan noken as custom untuk menyesuaikan karakter tenaga.",
              image_url: "assets/images/workshop/honda-supra-x-125-bore-up.webp",
              extra: {
                image_alt: "Honda Supra X 125 hitam dengan penyangga roda belakang",
                image_position: "center 63%",
              },
            },
          ],
        },
        {
          type: "Contact",
          order: 4,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Konsultasikan kebutuhan motormu.",
              description: "Ceritakan kondisi motor atau rencana pengerjaannya. Kami bantu menentukan langkah awal yang sesuai.",
              extra: {
                location_label: workshopLocation,
                location_title: "Lokasi",
                whatsapp_number: phone,
                whatsapp_label: "WhatsApp",
                consultation_topic: consultationTopic,
                form_title: "Mulai konsultasi",
                name_label: "Nama",
                name_placeholder: "Nama kamu",
                motor_label: "Tipe motor",
                motor_placeholder: "Contoh: Yamaha RX-King",
                service_label: "Layanan",
                service_placeholder: "Pilih layanan",
                general_service_label: "Belum yakin",
                detail_label: "Kebutuhan atau keluhan",
                optional_label: "(opsional)",
                detail_placeholder: "Contoh: Tarikan terasa berat saat mesin panas.",
                submit_label: "Lanjut ke WhatsApp",
                form_note: "Pesan bisa kamu cek dulu sebelum dikirim di WhatsApp.",
              },
              items: workshopServices.map(({ order, title }) => ({ order, title })),
            },
          ],
        },
        {
          type: "Footer",
          order: 5,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Garasi RJB",
              subtitle: "© 2026 Garasi RJB. Seluruh hak cipta dilindungi.",
              description: "Bengkel motor 2 tak dan 4 tak untuk servis, modifikasi, dan persiapan balap.",
              extra: {
                whatsapp_number: phone,
                consultation_topic: consultationTopic,
                navigation_label: "Navigasi footer",
                back_to_top: "Kembali ke atas",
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
