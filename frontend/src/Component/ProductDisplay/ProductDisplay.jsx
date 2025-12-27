import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplay = (props) => {
    const {product} = props
    // Same idea with the Breadcrum.jsx, visit for explaination
    // main idea: sherter the code
    const {addToCart} = useContext(ShopContext)
  return (
    <div className='productdisplay'>
        <div className="display-left">
            <div className="product-img-list">
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>
            <div className="product-img">
                <img src={product.image} alt="" className="main-img" />
            </div>
        </div>
        <div className="display-right">
            <h1>{product.name}</h1>
            <div className="product-rating">
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
                <p>(69)</p>
            </div>
            <div className="product-price">
                <div className='old-price'>${product.old_price}</div>
                <div className="new-price">${product.new_price}</div>
            </div>
            <div className="product-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </div>
            <div className="product-size">
                <h1>Available Size</h1>
                <div className="product-size-list">
                    <div>XS</div> 
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>
            <button onClick={() => {addToCart(product.id)}}>ADD TO CART</button>
            <div className="product-category"><span>Category: </span>Women, T-Shirt</div>
            <div className="product-category"><span>Tag: </span>Modern, Latest</div>
        </div>
    </div>
  )
}

export default ProductDisplay