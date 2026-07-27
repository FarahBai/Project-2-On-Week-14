const mongoose = require('mongoose');
const Book = require('./models/Book');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  const count = await Book.countDocuments();
  if (count === 0) {
    await Book.insertMany([
      { title: 'The Midnight Library', author: 'Matt Haig', genre: 'Fiction', price: 14.99, year: 2020, rating: 4.5, language: 'English' },
      { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', genre: 'Fantasy', price: 9.99, year: 1997, rating: 4.8, language: 'English' },
      { title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', price: 16.99, year: 2018, rating: 4.7, language: 'English' },
      { title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', price: 12.99, year: 1988, rating: 4.6, language: 'English' },
      { title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'Non-Fiction', price: 18.99, year: 2011, rating: 4.4, language: 'English' },
      { title: 'Harry Potter and the Chamber of Secrets', author: 'J.K. Rowling', genre: 'Fantasy', price: 10.99, year: 1998, rating: 4.7, language: 'English' },
      { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Classic', price: 7.99, year: 1925, rating: 4.2, language: 'English' },
      { title: 'Deep Work', author: 'Cal Newport', genre: 'Self-Help', price: 15.99, year: 2016, rating: 4.5, language: 'English' },
    ]);
    console.log('8 books seeded successfully');
  }
};

module.exports = connectDB;
