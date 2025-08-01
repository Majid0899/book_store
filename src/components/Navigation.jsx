import React, { useState } from 'react'
import {Link} from 'react-router-dom';

const Navigation = () => {
    const [isMenu,setisMenu]=useState(false)
  return (
    <>
    <nav className="bg-white shadow-md">
    <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600"><Link to="/">BookShelf</Link></h1>

      {/* <!-- Desktop Menu --> */}
      <ul className="hidden md:flex space-x-6 text-lg">
        <li>
          <Link className="hover:text-blue-500" to="/">Home</Link>
        </li>
        <li>
          <Link className="hover:text-blue-500" to="/books">BrowseBooks</Link>
        </li>
        <li>
          <Link className="hover:text-blue-500" to="/addbook">Add Book</Link>
        </li>
        
      </ul>

      {/* <!-- Mobile Menu Button --> */}
      {isMenu?<button className="md:hidden text-xl" onClick={()=>setisMenu(!isMenu)}>❌</button>:<button className="md:hidden text-2xl" onClick={()=>setisMenu(!isMenu)}>☰</button>}
      
       
    </div>

    {/* <!-- Mobile Dropdown --> */}
    {isMenu&&<div id="mobile-menu" className=" md:hidden px-4 pb-4">
    
          <ul className="md:flex space-x-6 text-lg">
        <li>
          <Link className="hover:text-blue-500" to="/">Home</Link>
        </li>
        <li>
          <Link className="hover:text-blue-500" to="/books">BrowseBooks</Link>
        </li>
        <li>
          <Link className="hover:text-blue-500" to="/addbook">Add Book</Link>
        </li>
        
      </ul>
        
    </div>}
    
  </nav>

    </>
  )
}

export default Navigation