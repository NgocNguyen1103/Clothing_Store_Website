import React from 'react'
import "./item.css";
import { Link } from 'react-router-dom';

const Item = (props) => {
  return (
    <div className='item'>
        {/* item is a link, every time user click on an item, it wil link to the URR, with parameter of this item */}
        <Link to={`/product/${props.id}`} onClick={window.scrollTo(0,0)}><img src={props.image} alt="item-image"/></Link>
        
        <p>{props.name}</p>
        <div className="item-prices">
            <div className="item-price-new">
                ${props.new_price}
            </div>
            <div className="item-price-old">
                ${props.old_price}
            </div>
        </div>
    </div>
  )
}

export default Item