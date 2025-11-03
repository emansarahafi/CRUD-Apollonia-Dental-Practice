const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/apollonia';

// Connect to MongoDB (no deprecated options)
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
const departmentsRouter = require('./routes/departments');
const employeesRouter = require('./routes/employees');

app.use('/api/departments', departmentsRouter);
app.use('/api/employees', employeesRouter);

app.get('/', (req, res) => res.send({ status: 'ok', message: 'Apollonia Employee Management API' }));

// Health check - useful for readiness/liveness probes
app.get('/api/health', (req, res) => {
  const state = mongoose.connection.readyState; // 0 disconnected, 1 connected
  const healthy = state === 1;
  res.json({ healthy, mongoState: state });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
