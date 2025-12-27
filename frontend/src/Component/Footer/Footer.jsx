import React from 'react'
import "./Footer.css";
import footer_logo from "../Assets/logo_big.png";
import instagram_icon from"../Assets/instagram_icon.png"
import pinterest_icon from"../Assets/pintester_icon.png"
import whatapp_icon from "../Assets/whatsapp_icon.png"

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={footer_logo} alt="logo" />
            <p>SHOPPER</p>
        </div>
        <ul className="footer-infor">
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className="footer-social">
            <img src={instagram_icon} alt="instagram icon" />
            <img src={pinterest_icon} alt="pinterest icon" />
            <img src={whatapp_icon} alt="whatapp icon" />
        </div>
        <div className="copyright">
            <hr />
            <p>@Copyright 2024 - All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer