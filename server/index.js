const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Service = require('./models/Service');
const Career = require('./models/Career');
const { services, careers } = require('./data/seedData');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Seed initial services & careers on startup if collections are empty
const seedDatabase = async () => {
  try {
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      await Service.insertMany(services);
      console.log('Services seeded successfully');
    }

    const careerCount = await Career.countDocuments();
    if (careerCount === 0) {
      await Career.insertMany(careers);
      console.log('Careers seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
};
seedDatabase();

// Routes
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/careers', require('./routes/careerRoutes'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Adimire API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
