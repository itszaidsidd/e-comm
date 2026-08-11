import React from 'react'
import { Link,useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate=useNavigate();
  const auth=localStorage.getItem('user')
  const logout=()=>{
    // console.log('logout clicked')
    localStorage.clear();
    navigation('/signup')
  }
  return (
    <nav>
        <div className="logo"><h2>E-Commerce Dashboard</h2></div>
        <ul>
            <li><Link to="/">Products</Link></li>
            <li><Link to="/add">Add Product</Link></li>
            <li><Link to="/update">Update Product</Link></li>
            {/* <li><Link to="/login">Login</Link></li> */}
            {/* <li>{auth?<Link to="/signup" onClick={logout} >Logout</Link>:
            <Link to="/signup">Signup</Link>}</li> */}
            {
              auth?<li><Link to="/signup" onClick={logout} >Logout</Link></li>:
              <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Signup</Link></li>
              </>
            }
        </ul>     
    </nav>
  )
}

export default Navbar
