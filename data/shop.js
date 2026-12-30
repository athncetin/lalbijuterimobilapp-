export const shop = {
  name: 'Lal Bijuteri',
  address: 'Çarşı Mah. Yazıkent Cd., Maliye yanı,\nBelediye Pasajı\n09760 Bozdoğan / Aydın',
  phone: '0544 841 11 18',
  email: '',
  heroTitle: 'Her detayda\nzarafet...',
  heroText: 'Şıklığı ve zarafeti bir arada sunan takılarla tanışın.',
  heroButton: 'Ürünleri İncele',
  heroImages: [
    { source: require('../assets/images/hero/silver-set-beige.jpg'), alt: 'Gümüş renkli kare taşlı kolye, küpe, yüzük ve bileklik', position: 0.85 },
    { source: require('../assets/images/hero/pearl-set.jpg'), alt: 'İncili kolye ve küpe', position: 0.3 },
    { source: require('../assets/images/hero/clover-bracelet.jpg'), alt: 'Yonca bileklik ve yüzükler', position: 0.85 },
    { source: require('../assets/images/hero/lilac-set.jpg'), alt: 'Kare taşlı kolye, küpe, yüzük ve altın bileklik', position: 0.8 },
  ],
};

export const topBarMessages = [
  'Hoş Geldiniz',
  'Pazar hariç her gün 10:00 – 18:00 arası hizmetinizdeyiz.',
];
export const topBarSeconds = 5;

export const socialLinks = {
  instagram: '',
  facebook: '',
};

export const phoneUrl = `tel:${shop.phone.replace(/\s/g, '')}`;
