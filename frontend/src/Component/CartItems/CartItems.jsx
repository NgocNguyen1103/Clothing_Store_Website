import React, {useContext} from 'react'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from '../Assets/cart_cross_icon.png'
import './CartItem.css'
const CartItems = () => {
    const {all_product, cartItem, removeFromCart, getTotalAmount} = useContext(ShopContext)
    // {console.log(cartItem)}
  return (
    <div className='cart-item'>
        <div className="cart-items-format-main">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
        <hr />
        {all_product.map((e) => {
            if (cartItem[e.id] > 0) {
                return  <div>
                            <div className="cart-items-format cart-items-format-main">
                                <img src={e.image} alt="" className="carticon-product-icon" />
                                <p className='cart-item-name'>{e.name}</p>
                                <p>${e.new_price}</p>
                                <button className='cart-item-quantity'>{cartItem[e.id]}</button>
                                <p>${e.new_price*cartItem[e.id]}</p>
                                <img className="cart-item-remove"src={remove_icon} alt="" onClick={() => removeFromCart(e.id)}/> 
                            </div>        
                            <hr />
                        </div>
                
            }
        return null
        })}
        
        <div className="cartitems-down">
            <div className="cartitems-total">
                <h1>Cart totals</h1>
                <div>
                    <div className="cartitems-total-item">
                        <p>Subtotal</p>
                        <p>${getTotalAmount()}</p>

                    </div>
                    <hr />
                    <div className="cartitems-total-item">
                        <p>Shipping Fee</p>
                        <p>Free</p>
                    </div>
                    <hr />
                    <div className="cartitems-total-item">
                        <h3>Total</h3>
                        <h3>${getTotalAmount()}</h3>
                    </div>
                </div>
                <button>PROCEED TO CHECHOUT</button>
            </div>
            <div className="cartitems-promocode">
                <p>If you have a promo code, Enter it here</p>
                <div className="cartitems-promobox">
                    <input type="text" placeholder='Promo code' />
                    <button>Submit</button>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default CartItems