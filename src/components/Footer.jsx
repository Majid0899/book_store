import React from 'react'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <footer>
      <div className=" mt-2 text-center flex flex-col py-6 text-sm text-gray-500">
        <h3 className='text-2xl font-bold'>Book Manager</h3>

        <ul className="flex flex-col  lg:flex-row mt-2.5 item-center justify-center gap-4">
          <li>
            <Link className="text-xl  bg-purple-100 text-purple-800 px-4 py-2 " to="/">Home</Link>
          </li>
          <li>
            <Link className="text-xl bg-blue-100 text-blue-800 px-4 py-2" to="/books">BrowseBooks</Link>
          </li>
          <li>
            <Link className="text-xl bg-red-100 text-red-800 px-4 py-2" to="/addbook">Add Book</Link>
          </li>

        </ul>

        <p className="mt-2 text-gray-950">&copy; 2025 Book Manager. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer