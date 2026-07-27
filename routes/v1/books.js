const express = require('express');
const router = express.Router();
const Book = require('../../models/Book');

// GET /api/v1/books
router.get('/', async (req, res) => {
  try {
    const {
      genre,
      year,
      language,
      minRating,
      search,
      page = 1,
      limit = 5,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    // TODO 1: Build the filter object
    // Add genre if it exists in req.query
    // Add language if it exists in req.query
    // Add year using Number() to cast it from a string
    // Add minRating using the $gte operator: { $gte: Number(minRating) }
    // Only add each field if it exists — do not add undefined values
    const filter = {};
    if (genre) {
      filter.genre = genre;
    }

    if (language) {
      filter.language = language;
    }

    if (year) {
      filter.year = Number(year);
    }

    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }

    // TODO 2: Wire text search
    // If search exists in req.query, add a $regex filter on the title field
    // Use $options: 'i' to make it case-insensitive
    // Example shape: filter.title = { $regex: search, $options: 'i' }
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }
    // TODO 3: Fix the pagination offset
    // Replace 0 with the correct formula so results land on the right page
    // Formula: (page - 1) * limit — cast both page and limit to Number() first
    const skip = (Number(page) - 1) * Number(limit);

    // TODO 4: Build the sort descriptor
    // Replace the empty object with a computed property key using sortBy as the field name
    // Set the direction to 1 if order is 'asc', or -1 if order is 'desc'
    // Example shape: { [sortBy]: order === 'asc' ? 1 : -1 }
    const sortObj = {
      [sortBy]: order === 'asc' ? 1 : -1,
    };

    const books = await Book.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .sort(sortObj);

    res.json({ count: books.length, page: Number(page), books });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
