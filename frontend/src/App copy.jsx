import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'

function App() {
  const routes=createBrowserRouter([
    {
      path:"/",
      element:"Product list"
    },
    {
      path:"/add",
      element:"Add Product"
    },
    {
      path:'/update',
      element:'Update Product'
    },
    {
      path:'/login',
      element:'Login'
    },
    {
      path:'/logout',
      element:'Logout'
    },
    {
      path:'/signup',
      element:"Signup page"
    }
  ])

  return (
    <>
      {/* <h1>Hello World</h1>
      <Navbar/> */}
      <RouterProvider router={routes}/>
    </>
  )
}

export default App
