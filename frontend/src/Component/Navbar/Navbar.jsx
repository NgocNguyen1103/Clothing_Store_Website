import React, {useState, useContext, useRef} from 'react';
import { Link } from 'react-router-dom';
import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { ShopContext } from '../../Context/ShopContext';
import nav_dropdown from'../Assets/nav_dropdown.png'

const Navbar = () => {

  const [menu,setMenu] = useState("shop")
  //const [uncolor, setColor] = useState("true")
  const {getTotalItem} = useContext(ShopContext)
  const menuRef = useRef()

  const dropdown_toogle = (e) =>{
    menuRef.current.classList.toggle('nav-menu-visible')
    e.target.classList.toggle('open')

  }
  return (
    <div className='navbar'>
        
        <Link to='/' style={{ textDecoration: "none"}}>
          <div className="nav-logo" onClick={() => {setMenu("shop")}}>
            <img src={logo} alt = "logo" />
            <p style={{color: "#e28559"}}>SHOPPER</p>
          </div>
        </Link>
        <img src={nav_dropdown} className='nav-dropdown' alt="" onClick={dropdown_toogle} />
        <ul className="nav-menu" ref={menuRef}>
          <li onClick={() => {setMenu("shop")}}>
            <Link to='/' style={{ textDecoration: "none"}}>Shop</Link>{menu ==="shop" ? <hr/> : <></>}
          </li>

          <li onClick={() => {setMenu("men")}}>
            <Link to='/men' style={{ textDecoration: "none"}}>Men</Link>{menu ==="men" ? <hr/> : <></>}
          </li>

          <li onClick={() => {setMenu("women")}}>
            <Link to='/women' style={{ textDecoration: "none"}}>Women</Link>{menu ==="women" ? <hr/> : <></>}
          </li>

          <li onClick={() => {setMenu("kid")}}>
            <Link to='/kids' style={{ textDecoration: "none"}}>Kids</Link>{menu ==="kid" ? <hr/> : <></>}
          </li>  
        </ul>
        <div className="nav-login-cart">
          {localStorage.getItem('jwt-token')?
          <>
            <p>{localStorage.getItem('user-name')}</p>
            <button onClick={() => {localStorage.removeItem('jwt-token');window.location.replace('/')}}>Logout</button>
          </>:
          <Link to='/login'><button onClick={() => {setMenu("login")}} >Login</button></Link>}
      
          <Link to='/cart' style={{ textDecoration: "none" }}>
            <img src={cart_icon} alt="cart logo" onClick={() => {setMenu("cart")}} />
          </Link>
          <div className="nav-cart-count">{getTotalItem()}</div>
        </div>

    </div>
  )
}
export default Navbar
