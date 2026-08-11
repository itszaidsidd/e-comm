import './App.css'
import Navbar from './components/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './components/Signup'
import PrivateComponent from './components/PrivateComponent'
import Login from './components/Login'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route element={<PrivateComponent />}>
            <Route path="/" element={<h1>Product list</h1>} />
            <Route path="/add" element={<h1>Add Product</h1>} />
            <Route path="/update" element={<h1>Update</h1>} />
          </Route>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
