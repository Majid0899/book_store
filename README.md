#  Online Library System

A simple online library system built with **React** and **Redux**.

##  Features

- **Home Page**
  - Welcome message and categories (Fiction, Non-Fiction, Sci-Fi, etc.)
  - Popular books listing
  - Navigation bar for easy routing

- **Browse Books Page**
  - View books filtered by category
  - Dynamic routing using `/books/:category`
  - Search functionality (title or author)
  - "View Details" for each book

- **Book Details Page**
  - Displays book title, author, description, and rating
  - Link to return to  books page

- **Add Book Page**
  - Form to add a new book
  - Redux for state management
  - Redirect to books page after submission
  - Form validation included

- **404 Page**
  - Handles undefined routes
  - Includes link back to Home

- **Dummy Data**
    - Books dummy data in utils folder

## 🛠️ Tech Stack

- React
- React Router DOM
- Redux Toolkit
- Tailwind CSS 
- Vite 

##  Project Structure
|src-
├── components/
│   ├── Navbar.jsx
│   ├── BookCard.jsx
│   ├── Home.jsx
│   ├── BrowseBooks.jsx
│   ├── BookDetails.jsx
│   ├── AddBook.jsx
│   ├── NotFound.jsx
├── utils/
│   ├── store.js
    ├── book.js
│   └── booksSlice.js
├── App.jsx
└── main.jsx


##  Installation & Setup

1. **Clone the repo**

```bash
git clone https://github.com/Majid0899/book_store.git
cd book_store

npm install

npm run dev

http://localhost:5173



