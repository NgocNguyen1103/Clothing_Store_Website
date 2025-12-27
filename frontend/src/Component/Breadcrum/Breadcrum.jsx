import React from 'react'
import './Breadcrum.css'
import arrow_icon from '../Assets/breadcrum_arrow.png'

const Breadcrum = (props) => {
    const {product} = props 
    // the attr from parent component is an object
    // the above code is not required, it just use to shorted the return code
  return (
    <div className='breadcrum'>
        {/* without the  const {product} = props*/}
        {/* HOME <img src={arrow_icon} alt="" /> SHOP <img src={arrow_icon} alt="" /> {props.product.category} <img src={arrow_icon} alt="" /> {props.product.name}  */}
        HOME <img src={arrow_icon} alt="" /> SHOP <img src={arrow_icon} alt="" /> {product.category} <img src={arrow_icon} alt="" /> {product.name}
    </div>
  )
}

export default Breadcrum