/* Kantin Untag - Static Data & Configuration */

export const SERVICE_FEE = 1000;
export const TAX_RATE = 0.12;

export function formatRupiah(angka) {
  return 'Rp' + Math.round(Number(angka) || 0).toLocaleString('id-ID');
}

// Daftar Kios Pilihan Mahasiswa (Beranda)
export const kiosPilihan = [
  {
    id: 1,
    alt: 'Kantin 1',
    nama: 'Kantin 1 - Masakan Rumahan Bu Sum',
    rating: 4.8,
    menu: 'Nasi Campur Komplit, Rawon Daging, Soto Ayam',
    harga: 15000,
    gambar: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 2,
    alt: 'Kantin 2',
    nama: 'Kantin 2 - Geprek Juara Untag',
    rating: 4.9,
    menu: 'Geprek Sambal Korek Level 1-5, Es Teh Jumbo',
    harga: 13000,
    gambar: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 3,
    alt: 'Kantin 3',
    nama: 'Kantin 3 - Mie Ayam & Bakso Pak Eko',
    rating: 4.7,
    menu: 'Mie Ayam Pangsit, Bakso Urat, Es Jeruk Segar',
    harga: 12000,
    gambar: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 4,
    alt: 'Kantin 4',
    nama: 'Kantin 4 - Nasi Goreng Cak Man',
    rating: 4.8,
    menu: 'Nasi Goreng Jawa, Mie Goreng, Kwetiau Spesial',
    harga: 14000,
    gambar: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=200&q=75&fm=webp'
  }
];

// Daftar Kios Kantin Untag (Jelajah)
export const dataKios = [
  {
    id: 1,
    nama: 'Kantin 1',
    menu: 'Nasi Campur Komplit, Rawon Daging, Soto',
    rating: 4.8,
    terlaris: 210,
    harga: 12000,
    status: 'Buka',
    jenis: ['Makanan'],
    populer: ['Porsi Kenyang', 'Layanan Ramah']
  },
  {
    id: 2,
    nama: 'Kantin 2',
    menu: 'Ayam Geprek Sambal Korek Level 1-5',
    rating: 4.9,
    terlaris: 340,
    harga: 13000,
    status: 'Buka',
    jenis: ['Makanan', 'Penyetan', 'Minuman'],
    populer: ['Rating Kios Tertinggi', 'Antrean Cepat (<10 Menit)', 'Porsi Kenyang']
  },
  {
    id: 3,
    nama: 'Kantin 3',
    menu: 'Bakso Urat Jumbo, Pangsit Mie Ayam',
    rating: 4.7,
    terlaris: 185,
    harga: 12000,
    status: 'Tutup',
    jenis: ['Makanan', 'Mie Ayam'],
    populer: ['Porsi Kenyang']
  },
  {
    id: 4,
    nama: 'Kantin 4',
    menu: 'Bebek Goreng Bumbu Hitam, Lele Penyet',
    rating: 4.9,
    terlaris: 290,
    harga: 15000,
    status: 'Buka',
    jenis: ['Makanan', 'Penyetan'],
    populer: ['Rating Kios Tertinggi', 'Layanan Ramah']
  },
  {
    id: 5,
    nama: 'Kantin 5',
    menu: 'Nasi Goreng Jawa, Mie Goreng, Es Teh, Pisang Crispy',
    rating: 4.6,
    terlaris: 160,
    harga: 11000,
    status: 'Buka',
    jenis: ['Makanan', 'Minuman', 'Camilan'],
    populer: ['Antrean Cepat (<10 Menit)', 'Layanan Ramah']
  }
];

// Opsi Filter Jelajah
export const FILTER_OPTIONS = {
  jenis: ['Makanan', 'Minuman', 'Mie Ayam', 'Camilan', 'Penyetan'],
  status: ['Buka Sekarang', 'Rating Tertinggi', 'Terlaris', 'Termurah'],
  populer: [
    'Rating Kios Tertinggi',
    'Antrean Cepat (<10 Menit)',
    'Porsi Kenyang',
    'Layanan Ramah'
  ],
  harga: ['Di bawah Rp15.000', 'Rp15.000 – Rp20.000']
};

// Grup Varian Wajib (Detail Kios)
export const spicyGroup = {
  title: 'Level Pedas',
  defaultIndex: 1,
  options: [
    { label: 'Level 1 (Pedas Santai - 3 Cabai)', sub: 'Cocok untuk yang tidak tahan terlalu pedas', price: 0 },
    { label: 'Level 3 (Pedas Nampol - 10 Cabai)', sub: 'Rekomendasi favorit mahasiswa Untag', price: 0 },
    { label: 'Level 5 (Pedas Mampus - 20 Cabai)', sub: 'Sensasi cabai rawit super melimpah', price: 0 }
  ]
};

export const teaGroup = {
  title: 'Pilih Jenis Teh',
  defaultIndex: 1,
  options: [
    { label: 'Original', sub: 'Cocok untuk kamu yang suka rasa asli teh', price: 0 },
    { label: 'Lychee Tea', sub: 'Cocok yang suka rasa leci', price: 0 },
    { label: 'Lemon Tea', sub: 'Cocok untuk yang suka rasa lemon', price: 0 }
  ]
};

export const tempGroup = {
  title: 'Pilih Penyajian',
  defaultIndex: 0,
  options: [
    { label: 'Dingin (Es)', sub: 'Segar disajikan dengan es batu', price: 0 },
    { label: 'Hangat', sub: 'Cocok untuk cuaca hujan atau pagi hari', price: 0 }
  ]
};

// Opsi Tambahan Lauk (Opsional - Detail Kios)
export const tambahanLauk = [
  { nama: 'Telur Dadar Krispi', harga: 4000 },
  { nama: 'Tempe & Tahu Goreng', harga: 3000 },
  { nama: 'Keju Mozarella Leleh', harga: 5000 },
  { nama: 'Ekstra Sambal Bawang', harga: 2000 }
];

// Kategori Menu Detail Kios
export const MENU_CATEGORIES = ['Paket Geprek', 'Minuman', 'Camilan', 'Penyetan'];

// Daftar Menu Kantin 2 (Detail Kios)
export const menus = [
  {
    id: 1,
    kategori: 'Paket Geprek',
    nama: 'Paket A Ayam Geprek Sambal Bawang',
    deskripsi: 'Ayam geprek + Nasi',
    deskripsiLengkap: 'Ayam goreng tepung krispi geprek dengan ulekan cabai rawit & bawang putih panas, disajikan dengan nasi pulen hangat.',
    harga: 13000,
    requiredGroup: spicyGroup,
    hasAddons: true,
    gambar: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 2,
    kategori: 'Paket Geprek',
    nama: 'Paket B Ayam Geprek Sambal Bawang',
    deskripsi: 'Ayam geprek + Nasi + Sayuran',
    deskripsiLengkap: 'Ayam goreng tepung krispi geprek dengan sambal bawang pedas, nasi pulen hangat, serta lalapan & sayuran segar.',
    harga: 17000,
    requiredGroup: spicyGroup,
    hasAddons: true,
    gambar: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 3,
    kategori: 'Paket Geprek',
    nama: 'Paket C Ayam Geprek Mozarella',
    deskripsi: 'Ayam geprek + Keju Leleh + Nasi',
    deskripsiLengkap: 'Ayam geprek krispi dibalut lelehan keju mozarella gurih dengan sambal bawang dan nasi hangat.',
    harga: 20000,
    requiredGroup: spicyGroup,
    hasAddons: true,
    gambar: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 4,
    kategori: 'Minuman',
    nama: 'Es Teh Jumbo',
    deskripsi: 'Es teh Jumbo 600ml',
    deskripsiLengkap: 'Menyajikan minuman dingin dengan varian berbagai rasa teh.',
    harga: 3000,
    requiredGroup: teaGroup,
    hasAddons: false,
    gambar: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 5,
    kategori: 'Minuman',
    nama: 'Es Jeruk Peras',
    deskripsi: 'Jeruk peras',
    deskripsiLengkap: 'Perasan jeruk asli segar ukuran jumbo, tersedia pilihan dingin atau hangat.',
    harga: 5000,
    requiredGroup: tempGroup,
    hasAddons: false,
    gambar: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 6,
    kategori: 'Camilan',
    nama: 'Jamur Crispy Pedas',
    deskripsi: 'Jamur tiram goreng + saus sambal',
    deskripsiLengkap: 'Jamur tiram pilihan digoreng tepung super renyah dengan taburan bumbu pedas gurih.',
    harga: 8000,
    requiredGroup: null,
    hasAddons: false,
    gambar: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=200&q=75&fm=webp'
  },
  {
    id: 7,
    kategori: 'Penyetan',
    nama: 'Tempe & Tahu Penyet',
    deskripsi: 'Tempe, tahu, nasi, sambal terasi + lalapan',
    deskripsiLengkap: 'Tempe dan tahu goreng hangat dipenyet bersama sambal terasi segar dan lalapan lengkap.',
    harga: 10000,
    requiredGroup: spicyGroup,
    hasAddons: true,
    gambar: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=200&q=75&fm=webp'
  }
];
