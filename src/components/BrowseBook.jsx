import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
// import { books } from '../utils/books';

const BrowseBook = () => {
  const [SearchText, setSearchText] = useState("")
  const [filterbooks, setfilterbooks] = useState([]);
  const [error, seterror] = useState(null);
  const [finalbook,setfinalbook]=useState([])

  const { category } = useParams();
  const books = useSelector((state) => state.book.items);


  const handleSearch = () => {

    if(SearchText.trim()===""){
      seterror("Please Enter a book Title or Author Name !!!")
    }
    else{
    
    seterror(null);
    /*Find book by the author or title */
    const searchbook = books.filter((book) => { return book.title.toLowerCase() === SearchText.toLowerCase() || book.author.toLowerCase() === SearchText.toLowerCase() })
    
    if (searchbook.length > 0) {
      setfilterbooks(searchbook);
      seterror(null);
    } else {
      setfilterbooks([]);
      seterror(`No Books Exist for "${SearchText}"`);
    }
  }
  }


  function handleBack(){
    seterror(null)
    setfilterbooks([])
    setSearchText("") 
  }

  useEffect(()=>{
    if(filterbooks.length>0){
      setfinalbook(filterbooks);
    }
    else{
      /*Filter the books if category is present*/
      const category_books=category ? books.filter((book) => book.category.toLowerCase() === category.toLowerCase()) : books;
      setfinalbook(category_books)
    }
  },[books, category, filterbooks])
  

  return (
    <>
      <div className="max-w-5xl min-h-screen mx-auto">
        <h1 className="text-4xl font-bold text-center my-4">Books</h1>


        <div className="flex flex-col md:flex-row items-center gap-2 mb-6">
          <input
            type="text"
            value={SearchText}
            placeholder="Search books Title or Author..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            onClick={handleSearch}>
            Search
          </button>
        </div>

        {error ? (
          <div className="flex flex-col mt-2 justify-center items-center">
            <div className="bg-blue-100 text-red-500 px-4 py-2 rounded-full">{error}</div>
              <button 
                    className="my-4 self-center px-4 py-2 bg-blue-500 text-center text-white rounded-lg shadow hover:bg-blue-600 transition" onClick={handleBack}>
                    <Link to="/books">Go Back</Link>
                  </button> 

          </div>)
          :
          (<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {finalbook.map((book) => (

              <div className="bg-white rounded-2xl shadow-lg mx-2 my-2 shadow-blue-800 overflow-hidden" key={book.id}>
                <img src={book.image} alt={book.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h2 className="text-xl font-semibold mb-1">{book.title}</h2>
                  <p className="text-gray-700 mb-1">{book.author}</p>
                  <p className="text-gray-500 text-sm">Category:{book.category}</p>
                  <button className="mt-3 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"><Link to={`/bookdetails/${book.id}`}>View Details</Link> </button>
                </div>
              </div>
            ))}
          </div>)}
          {filterbooks.length >0 && 
          <div className='flex justify-center items-center'>
            <button 
                    className="my-4  px-4 py-2 bg-blue-500 text-center text-white rounded-lg shadow hover:bg-blue-600 transition" onClick={handleBack}>
                    <Link to="/books">Go Back</Link>
                  </button>
            </div>}

      </div>
    </>
  )
}

export default BrowseBook