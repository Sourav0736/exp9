const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const parcelRoutes = require('./routes/parcelRoutes');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());


// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/parcels', parcelRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
