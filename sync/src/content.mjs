// Sumber tarif, kontak, dan ketentuan: ELZANCREATIVE - PRICELIST.pdf, hlm. 1–6.
export const whatsapp = '6281266992554'
export const displayPhone = '+62 812-6699-2554'
export const instagram = 'https://www.instagram.com/bramaputraandika'
export const contact = (
  message = 'Halo Elzan Creative, saya ingin konsultasi tentang desain untuk brand saya.',
) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`

const idr = new Intl.NumberFormat('id-ID')
export const rupiah = (n) => 'Rp' + idr.format(n)

export const singles = [
  {
    name: 'Feed & Story',
    format: 'JPG',
    unit: 'slide',
    price: 50000,
    description:
      'Satu slide gambar untuk feed atau story. Cocok untuk menampilkan produk, membagikan tips, atau mengumumkan promo.',
  },
  {
    name: 'Desain Animasi',
    format: 'MP4',
    unit: 'slide',
    price: 60000,
    description:
      'Satu slide feed atau story dengan teks atau objek bergerak. Gunakan untuk menonjolkan pesan utama, seperti tanggal peluncuran atau harga promo.',
  },
  {
    name: 'Video Reels',
    format: 'Video',
    unit: 'video',
    price: 80000,
    original: 100000,
    description:
      'Video pendek untuk mengenalkan produk atau memperlihatkan proses perawatan. Sudah termasuk musik, teks penjelasan, dan subtitel.',
  },
  {
    name: 'Video Reels AI',
    format: 'Video',
    unit: 'video',
    price: 200000,
    startingPrice: true,
    description:
      'Kami membuat video pendek dengan bantuan AI untuk memperkenalkan produk atau menceritakan kisah brand kamu. Harga akhir disesuaikan dengan konsep video yang kamu inginkan.',
  },
  {
    name: 'Desain Cetak A4',
    format: 'A4',
    unit: 'lembar',
    price: 65000,
    original: 75000,
    description:
      'Desain satu lembar ukuran A4 untuk kebutuhan cetak, seperti daftar harga, brosur, atau poster promosi.',
  },
]

export const plans = [
  { name: 'Lite', price: 1500000, feed: '1', story: '1', timed: true },
  { name: 'Basic', price: 2500000, feed: '1–2', story: '1', animated: true, timed: true, popular: true },
  { name: 'Standard', price: 3500000, feed: '1–2', story: '1–2', animated: true, reels: 4 },
  {
    name: 'Premium',
    price: 4500000,
    feed: '1–3',
    story: '1–3',
    animated: true,
    reels: 4,
    print: true,
    extraPromo: true,
  },
]

export const expiry =
  'Sisa kuota hangus setelah 28 hari. Untuk melanjutkan, kamu bisa membeli paket baru atau memesan desain satuan.'
export const exchange = 'Kamu bisa menukar 2 slide story dengan 1 video Reels.'
export const timedRevision =
  'Revisi tanpa batas selama 24 jam setelah desain dikirim. Setelah itu, biayanya Rp5.000 per revisi.'
export const payment =
  'Pengerjaan dimulai setelah pembayaran penuh atau uang muka 50%. Jika memilih uang muka, pelunasan dilakukan setelah desain pertama dikirim dan kamu menyetujui tata letaknya.'

export function benefits(plan, full = false) {
  return [
    `${plan.feed} slide feed per hari`,
    `${plan.story} slide story per hari`,
    ...(plan.animated
      ? ['Format JPG atau MP4' + (full ? ' dengan animasi teks atau objek untuk feed dan story.' : '')]
      : []),
    ...(full ? [exchange] : []),
    ...(plan.reels
      ? [
          `${plan.reels} Reels ${full ? 'dalam 28 hari, masing-masing maksimal 1 menit.' : 'hingga 1 menit'}`,
          'Caption dan tagar' + (full ? ' yang relevan untuk setiap postingan.' : ''),
        ]
      : []),
    ...(plan.print
      ? [
          'Desain promo A4 siap cetak',
          'Desain spanduk 2 kali' + (full ? ' dalam 28 hari jika diperlukan.' : ''),
        ]
      : []),
    ...(full
      ? [
          `Slide feed untuk promo tidak dibatasi jumlahnya dan ${plan.extraPromo ? 'tidak ' : ''}mengurangi kuota harian.`,
        ]
      : [plan.extraPromo ? 'Promo di luar kuota harian' : 'Promo dari kuota harian']),
    plan.timed ? (full ? timedRevision : 'Revisi bebas dalam 24 jam') : 'Revisi tanpa batas',
  ]
}

export const faq = [
  [
    'Bagaimana cara memesan desain?',
    'Pilih layanan satuan atau paket 28 hari, lalu lanjutkan ke WhatsApp. Ceritakan produk, tujuan, dan gaya desain yang kamu inginkan. Kami akan membahas kebutuhan dan jadwal pengerjaan denganmu.',
  ],
  ['Bagaimana sistem pembayarannya?', payment],
  [
    'Apakah saya harus menyiapkan tema konten?',
    'Kamu bisa mendiskusikan tema setiap unggahan bersama kami atau menyerahkan pilihan temanya kepada desainer. Kalau ada yang ingin diubah, langsung sampaikan saat menerima desain.',
  ],
  [
    'Apakah kuota story bisa ditukar dengan Reels?',
    exchange +
      ' Ini berlaku di semua paket 28 hari. Khusus Standard dan Premium, kamu juga mendapat 4 Reels berdurasi maksimal 1 menit per video.',
  ],
  [
    'Apakah konten promo mengurangi kuota harian?',
    'Jumlah slide feed untuk promo tidak dibatasi. Pada paket Lite, Basic, dan Standard, slide promo menggunakan kuota harian. Pada paket Premium, slide promo tidak mengurangi kuota harian.',
  ],
  [
    'Berapa kali saya bisa meminta revisi?',
    'Untuk Lite dan Basic, revisi tidak dibatasi selama 24 jam setelah desain dikirim. Setelah 24 jam, biayanya Rp5.000 per revisi. Standard dan Premium mencakup revisi tanpa batas. Untuk pesanan satuan, diskusikan ketentuan revisi saat memesan.',
  ],
  ['Bagaimana jika kuota paket masih tersisa?', expiry],
  [
    'Bisa pesan ukuran atau desain khusus?',
    'Bisa. Sampaikan ukuran, tujuan, dan referensi desainmu lewat WhatsApp agar kami bisa menyesuaikan penawaran.',
  ],
]

export function totalFor(amounts) {
  return singles.reduce((sum, service, i) => sum + service.price * amounts[i], 0)
}

export function totalLabel(amounts) {
  return singles.some((item,i)=>item.startingPrice && amounts[i]>0) ? 'Estimasi total mulai dari' : 'Estimasi total'
}

export function orderText(amounts) {
  const items = singles.flatMap((service, i) =>
    amounts[i] ? [`• ${service.name} (${service.startingPrice ? 'mulai dari ' + rupiah(service.price) + ' per video' : service.format}) × ${amounts[i]} ${service.unit}`] : [],
  )
  return [
    'Halo Elzan Creative, saya ingin memesan desain satuan.',
    ...items,
    `${totalLabel(amounts)} ${rupiah(totalFor(amounts))}.`,
    'Boleh diskusi lebih lanjut?',
  ].join('\n')
}
