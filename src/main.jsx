import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import AddBook from './components/AddBook.jsx'
import BrowseBook from './components/BrowseBook.jsx';
import Home from './components/Home.jsx'
import NotFound from './components/NotFound.jsx'
import BookDetails from './components/BookDetails.jsx'

const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<NotFound/>,
    children:[
      {
        path:"",
        element:<Home />
      },
      {
        path:"/books",
        element:<BrowseBook />
      },
      {
        path:"/books/:category",
        element:<BrowseBook />
      },
      {
        path:"/addbook",
        element:<AddBook />
      },
      {
        path:"/bookdetails/:id",
        element:<BookDetails/>
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
