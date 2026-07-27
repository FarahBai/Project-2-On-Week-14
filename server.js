require('dotenv').config();
const express = require('express');
const connectDB = require('./db');

const app = express();
app.use(express.json());

connectDB();

const bookRoutes = require('./routes/v1/books');

// TODO 5: Fix the versioned mount path
// Change the empty string '' to '/api/v1' so all book routes resolve correctly
// Without this fix, GET /api/v1/books will return 404
app.use('/api/v1', bookRoutes);


app.listen(3000, () => {
  console.log('Book Store API running on port 3000');
});
