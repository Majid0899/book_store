import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../utils/bookSlice'
import { Link, useNavigate } from 'react-router-dom'

const AddBook = () => {

  const [Title, setTitle] = useState("")
  const [Author, setAuthor] = useState("")
  const [Category, setCategory] = useState("")
  const [Description, setDescription] = useState("")
  const [Image, setImage] = useState("")
  const [Rating, setRating] = useState(0)
  const [Error, setError] = useState({})

  const dispatch = useDispatch()
  const navigate = useNavigate();

  function validateFields() {
    const noNumbersRegex = /^[^\d]+$/;
    const imageRegex = /\.(jpg|jpeg|png|gif)$/i;
    const newErrors = {}

    if (!Title.trim() || !noNumbersRegex.test(Title.trim())) {
      newErrors.title = "Title is required and must not contain numbers."
    }
    if (!Author.trim() || !noNumbersRegex.test(Author.trim())) {
      newErrors.author = "Author is required and must not contain numbers."
    }
    if (!Description.trim()) {
      newErrors.description = "Description is required"
    }
    if (!Image.trim() || !imageRegex.test(Image.trim())) {
      newErrors.image = "Enter a valid image URL (must end with .jpg, .jpeg, .png, or .gif)."
    }

    const ratingValue = parseFloat(Rating);
    if (isNaN(ratingValue) || ratingValue < 1 || ratingValue > 5) {
      newErrors.rating = "Rating is required and must be a number between 1 and 5."
    }

    setError(newErrors)
    return Object.keys(newErrors).length === 0;
  }

  const handleAddBook = (e) => {
    e.preventDefault()
    const isValid = validateFields()

    if (isValid) {
      const book = {
        id: Date.now(),
        title: Title,
        author: Author,
        category: Category,
        description: Description,
        image: Image,
        rating: Rating
      }
      dispatch(addItem(book))
      navigate("/books")
    }
  }

  return (
    <div className="max-w-xl  mx-auto my-4 bg-white p-8 rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-center">Add New Book</h1>
      <form id="bookForm" className="space-y-4">
        
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            id="title"
            className="w-full px-4 py-2 border rounded-lg"
            value={Title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          {Error.title && <p className="text-red-500 text-sm mt-1">{Error.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Author</label>
          <input
            type="text"
            id="author"
            className="w-full px-4 py-2 border rounded-lg"
            value={Author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
          {Error.author && <p className="text-red-500 text-sm mt-1">{Error.author}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            id="category"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Fiction">Fiction</option>
            <option value="Non-fiction">Non-fiction</option>
            <option value="Sci-fi">Sci-fi</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Biography">Biography</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            id="description"
            rows="4"
            className="w-full px-4 py-2 border rounded-lg"
            value={Description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
          {Error.description && <p className="text-red-500 text-sm mt-1">{Error.description}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input
            type="url"
            id="image"
            className="w-full px-4 py-2 border rounded-lg"
            value={Image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
          {Error.image && <p className="text-red-500 text-sm mt-1">{Error.image}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Rating (1–5)</label>
          <input
            type="number"
            id="rating"
            className="w-full px-4 py-2 border rounded-lg"
            min="1"
            max="5"
            onChange={(e) => setRating(e.target.value)}
            required
          />
          {Error.rating && <p className="text-red-500 text-sm mt-1">{Error.rating}</p>} 
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
            onClick={handleAddBook}
          >
            Add Book
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddBook
