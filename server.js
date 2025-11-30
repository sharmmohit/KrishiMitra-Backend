const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const farmerRoutes = require('./routes/farmerRoutes');
const cropRoutes = require('./routes/cropRoutes');

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:5173','https://krishi-mitra-frontend-45em.vercel.app'],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.send('Krishiमित्र Backend API is running...');
});

app.use('/api', farmerRoutes);
app.use('/api/crops', cropRoutes);

app.use(errorHandler);

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
