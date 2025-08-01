import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const PopularBook = () => {
  const books=useSelector((state)=>state.book.items)
  const popular_book=books.filter((book)=>book.rating>4.6)
  
  return (
    <>
      {/* <!-- Popular Books Section --> */}
      <section className="mx-2 shadow-lg shadow-blue-800 bg-blue-400 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-2xl font-semibold mb-6 text-center text-white">Popular Books</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {/* Book Cards */}

            {popular_book.map((book)=>(
              <div className="bg-gray-50 rounded-lg shadow hover:shadow-md hover:shadow-gray-950 overflow-hidden">
              <img src={book.image} alt="Book cover" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="text-xl font-bold mb-1">{book.title}</h4>
                <p className="mb-2 text-gray-600">By {book.author}</p>
                <Link to={`/bookdetails/${book.id}`} className="text-blue-600 hover:underline">View Details</Link>

              </div>
            </div>
            ))} 

          </div>
        </div>
      </section>

    </>
  )
}

export default PopularBook