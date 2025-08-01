import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'

const BookDetails = () => {
  const book_id=useParams()
  const books=useSelector((state)=>state.book.items);
  const book=books.find((book)=>book.id==book_id.id);
  
  return (
    <div className="p-6 max-w-xl mx-auto flex flex-col">
      <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600" alt="Image" className="w-full h-64 object-cover rounded mb-4" />
      <h2 className="text-3xl font-bold">{book.title}</h2>
      <p className="text-lg text-gray-700 mt-2">{book.author}</p>
      <p className="mt-4">{book.description}</p>
      <p className="mt-4">{book.rating} ⭐</p>
    <button 
        className="my-4 self-center px-4 py-2 bg-blue-500 text-center text-white rounded-lg shadow hover:bg-blue-600 transition">
        <Link to="/books">Go Back</Link>
      </button>
    </div>
  )
}

export default BookDetails