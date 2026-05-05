const dotenv = require('dotenv')
const connectDb = require('./config/db')
const Product = require('./models/Product')

dotenv.config()

const phones = [
  {
    title: 'iPhone 15 Pro',
    description: 'Флагман Apple с чипом A17 Pro и титановым корпусом.',
    price: 999,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg',
    category: 'Смартфоны',
    inStock: 10
  },
  {
    title: 'iPhone 14',
    description: 'Надёжный iPhone с отличной камерой и производительностью.',
    price: 799,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg',
    category: 'Смартфоны',
    inStock: 15
  },
  {
    title: 'Samsung Galaxy S24 Ultra',
    description: 'Топовый Android-флагман с S-Pen и камерой 200 МП.',
    price: 1199,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g.jpg',
    category: 'Смартфоны',
    inStock: 8
  },
  {
    title: 'Samsung Galaxy S23',
    description: 'Компактный флагман с отличным экраном и камерой.',
    price: 699,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-5g.jpg',
    category: 'Смартфоны',
    inStock: 14
  },
  {
    title: 'Google Pixel 8',
    description: 'Чистый Android с одной из лучших камер.',
    price: 699,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg',
    category: 'Смартфоны',
    inStock: 12
  },
  {
    title: 'Google Pixel 7a',
    description: 'Доступный Pixel с камерой уровня флагмана.',
    price: 499,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7a.jpg',
    category: 'Смартфоны',
    inStock: 18
  },
  {
    title: 'OnePlus 12',
    description: 'Быстрый Android-смартфон с плавным интерфейсом и быстрой зарядкой.',
    price: 799,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg',
    category: 'Смартфоны',
    inStock: 11
  },
  {
    title: 'OnePlus Nord 3',
    description: 'Смартфон среднего класса с хорошей производительностью.',
    price: 449,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-3.jpg',
    category: 'Смартфоны',
    inStock: 20
  },
  {
    title: 'Xiaomi 14',
    description: 'Флагман Xiaomi с камерой Leica.',
    price: 749,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14.jpg',
    category: 'Смартфоны',
    inStock: 13
  },
  {
    title: 'Xiaomi Redmi Note 13',
    description: 'Бюджетный смартфон с AMOLED-экраном.',
    price: 299,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13.jpg',
    category: 'Смартфоны',
    inStock: 25
  },
  {
    title: 'Huawei P60 Pro',
    description: 'Премиальный смартфон с продвинутой камерой.',
    price: 899,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/huawei-p60-pro.jpg',
    category: 'Смартфоны',
    inStock: 9
  },
  {
    title: 'Oppo Find X6 Pro',
    description: 'Флагман с отличным дизайном и характеристиками.',
    price: 899,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x6-pro.jpg',
    category: 'Смартфоны',
    inStock: 7
  },
  {
    title: 'Oppo Reno 10',
    description: 'Стильный смартфон среднего класса.',
    price: 399,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno10.jpg',
    category: 'Смартфоны',
    inStock: 16
  },
  {
    title: 'Vivo X100 Pro',
    description: 'Смартфон с упором на камеру.',
    price: 899,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/vivo-x100-pro.jpg',
    category: 'Смартфоны',
    inStock: 10
  },
  {
    title: 'Realme GT 5',
    description: 'Производительный смартфон для повседневных задач.',
    price: 499,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/realme-gt5.jpg',
    category: 'Смартфоны',
    inStock: 19
  },
  {
    title: 'Motorola Edge 40',
    description: 'Чистый Android и хорошая автономность.',
    price: 499,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/motorola-edge-40.jpg',
    category: 'Смартфоны',
    inStock: 14
  },
  {
    title: 'Nothing Phone (2)',
    description: 'Уникальный дизайн с прозрачным корпусом и подсветкой Glyph.',
    price: 599,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-2.jpg',
    category: 'Смартфоны',
    inStock: 12
  },
  {
    title: 'Sony Xperia 1 V',
    description: 'Профессиональная камера и 4K-дисплей.',
    price: 1199,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/sony-xperia-1-v.jpg',
    category: 'Смартфоны',
    inStock: 6
  }
]

const seedProducts = async () => {
  try {
    await connectDb()
    await Product.deleteMany()
    await Product.insertMany(phones)
    console.log('Products seeded')
    process.exit(0)
  } catch (error) {
    console.error('Seeding error:', error.message)
    process.exit(1)
  }
}

seedProducts()
