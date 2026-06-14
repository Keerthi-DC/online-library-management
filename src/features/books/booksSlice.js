// src/features/books/booksSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Dummy initial data for the library
const initialBooks = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    description: 'A novel set in the Roaring Twenties, exploring themes of wealth and the American Dream.',
    rating: 4.5,
    popular: true,
  },
  {
    id: '2',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Non-Fiction',
    description: 'An accessible overview of cosmology and the nature of the universe.',
    rating: 4.7,
    popular: true,
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Sci-Fi',
    description: 'Epic science‑fiction saga of politics, religion, and desert planets.',
    rating: 4.8,
    popular: false,
  },
  {
    id: '4',
    title: 'The Hound of the Baskervilles',
    author: 'Arthur Conan Doyle',
    category: 'Mystery',
    description: 'Sherlock Holmes investigates a legendary curse on the moor.',
    rating: 4.6,
    popular: false,
  },
];

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    list: initialBooks,
  },
  reducers: {
    addBook: (state, action) => {
      // Prepend the new book to the list so it appears first
      state.list.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
