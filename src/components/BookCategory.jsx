import React from 'react'
import { Link } from 'react-router-dom'
const BookCategory = () => {
  return (
    <>
      <section className="py-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to BookShelf</h2>
        <p className="text-lg mb-8">Discover your next favorite book by exploring our categories below.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full"><Link to="/books/Fiction">Fiction</Link></span>
          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full"><Link to="/books/Non-fiction">Non-Fiction</Link></span>
          <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full"><Link to="/books/Sci-fi">Sci-Fi</Link></span>
          <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full"><Link to="/books/Fantasy">Fantasy</Link></span>
          <span className="bg-pink-100 text-pink-800 px-4 py-2 rounded-full"><Link to="/books/Biography">Biography</Link></span>
        </div>
      </section>
    </>
  )
}

export default BookCategory