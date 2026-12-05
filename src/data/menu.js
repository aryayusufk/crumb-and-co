import croissant from '../assets/images/menu-classic-croissant.webp'
import brownies from '../assets/images/menu-chocolate-brownies.webp'
import shortcake from '../assets/images/menu-strawberry-shortcake.webp'
import cheesecake from '../assets/images/menu-burnt-cheesecake.webp'
import cinnamonRoll from '../assets/images/menu-cinnamon-roll.webp'
import latte from '../assets/images/menu-iced-signature-latte.webp'

// Harga disimpan sebagai angka, diformat saat tampil: "Rp28.000"
export const formatRupiah = (n) => `Rp${new Intl.NumberFormat('id-ID').format(n)}`

export const menu = [
  {
    id: 'classic-croissant',
    name: 'Classic Croissant',
    price: 28000,
    unit: 'per buah',
    description: 'Pastry renyah dengan tekstur lembut dan buttery.',
    image: croissant,
    alt: 'Croissant keemasan dengan lapisan renyah di atas latar putih.',
  },
  {
    id: 'chocolate-brownies',
    name: 'Chocolate Brownies',
    price: 25000,
    unit: 'per potong',
    description: 'Brownies cokelat dengan tekstur fudgy dan rasa cokelat intens.',
    image: brownies,
    alt: 'Brownies cokelat dengan dua skop es krim vanila di atasnya.',
  },
  {
    id: 'strawberry-shortcake',
    name: 'Strawberry Shortcake',
    price: 38000,
    unit: 'per potong',
    description: 'Kue spons lembut dengan krim dan potongan stroberi.',
    image: shortcake,
    alt: 'Potongan kue spons dengan krim dan stroberi di atas piring putih, bersama cream puff dan dua macaron.',
  },
  {
    id: 'burnt-cheesecake',
    name: 'Burnt Cheesecake',
    price: 42000,
    unit: 'per potong',
    description: 'Cheesecake panggang dengan tekstur creamy dan bagian atas caramelized.',
    image: cheesecake,
    alt: 'Potongan cheesecake dengan lapisan krim cokelat di atas dasar biskuit.',
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    price: 30000,
    unit: 'per buah',
    description: 'Roti gulung kayu manis dengan topping cream cheese.',
    image: cinnamonRoll,
    alt: 'Cinnamon roll berlapis berbentuk spiral, bertabur gula halus, di atas piring kecil putih.',
  },
  {
    id: 'iced-signature-latte',
    name: 'Iced Signature Latte',
    price: 32000,
    unit: 'per gelas (16 oz)',
    description: 'Minuman kopi susu dingin sebagai pendamping kue.',
    image: latte,
    alt: 'Segelas kopi susu dingin berlapis dengan es batu di atas latar putih.',
  },
]