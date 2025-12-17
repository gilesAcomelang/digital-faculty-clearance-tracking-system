import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import clearanceRoutes from './routes/clearanceRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;
// Connect MongoDB
connectDB();

app.use(express.json());



// Routes
app.use('/api', clearanceRoutes);

app.get('/', (req, res) => {
  res.send('Digital Faculty Clearance Tracking System API is running');
});


app.listen(PORT, () => { console.log(`Server running on port ${PORT}`);});
