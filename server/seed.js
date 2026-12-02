require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

const sampleProducts = [
  {
    name: 'Tai nghe không dây AirBeat',
    price: 1290000,
    category: 'Phụ kiện',
    imageUrl: 'https://placehold.co/800x600?text=AirBeat+Headphones',
    description: 'Tai nghe không dây âm thanh sống động, thiết kế nhẹ và thời lượng pin dài.',
    stock: 25
  },
  {
    name: 'Đồng hồ thông minh Active',
    price: 2190000,
    category: 'Điện tử',
    imageUrl: 'https://placehold.co/800x600?text=Active+Smartwatch',
    description: 'Theo dõi vận động, nhịp tim và thông báo hằng ngày trên màn hình sắc nét.',
    stock: 18
  },
  {
    name: 'Bình giữ nhiệt Urban',
    price: 390000,
    category: 'Gia dụng',
    imageUrl: 'https://placehold.co/800x600?text=Urban+Bottle',
    description: 'Bình thép không gỉ hai lớp giúp giữ nóng hoặc lạnh cho những chuyến đi.',
    stock: 42
  },
  {
    name: 'Balo City Explorer',
    price: 850000,
    category: 'Thời trang',
    imageUrl: 'https://placehold.co/800x600?text=City+Backpack',
    description: 'Balo gọn nhẹ với ngăn chống sốc laptop và chất liệu chống thấm nhẹ.',
    stock: 13
  },
  {
    name: 'Đèn bàn Lumi',
    price: 560000,
    category: 'Gia dụng',
    imageUrl: 'https://placehold.co/800x600?text=Lumi+Desk+Lamp',
    description: 'Đèn bàn LED với ba mức sáng, phù hợp học tập và làm việc tại nhà.',
    stock: 30
  },
  {
    name: 'Loa Bluetooth Mini',
    price: 990000,
    category: 'Điện tử',
    imageUrl: 'https://placehold.co/800x600?text=Mini+Bluetooth+Speaker',
    description: 'Loa di động nhỏ gọn, kết nối Bluetooth ổn định và âm thanh rõ ràng.',
    stock: 21
  }
];

async function seed() {
  try {
    await connectDB();
    let admin = await User.findOne({ email: 'admin@example.com' });
    if (!admin) {
      admin = await User.create({
        name: 'Quản trị viên',
        email: 'admin@example.com',
        password: '123456',
        role: 'admin'
      });
    }
    admin.role = 'admin';
    await admin.save();

    await Product.deleteMany({});
    await Product.insertMany(sampleProducts.map((product) => ({
      ...product,
      createdBy: admin._id
    })));
    console.log('Seed complete: demo account and 6 products are ready.');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
