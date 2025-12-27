import React, { use, useEffect, useState } from 'react'
import { data } from 'react-router-dom'
import cross_icon from '../../assets/Admin_Assets/cross_icon.png'
import './ListProduct.css'
const ListProduct = () => {

  const [allProducts, setAllProducts] = useState([])

  const fetchInfor = async () => {
    await fetch('http://localhost:4001/get_all_product')
      .then((res) => res.json())
      .then((data) => { setAllProducts(data) })
  }

  const deleteProduct = async (id) => {
    await fetch('http://localhost:4001/delete_product', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: id })
    })
    await fetchInfor()

  }

  useEffect(() => {
    fetchInfor();
  }, [])



  return (
    <div className='product-list'>
      <h1>All Products</h1>
      <div className="listproduct-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>

      </div>
      <div className="listproduct-allproducts">
        <hr />
        {allProducts.map((product, index) => {
          return <div key={index} className="listproduct-format-main listproduct-format">
            <img src={product.image} alt="" className="listproduct-product-icon" />
            <p>{product.name}</p>
            <p>$ {product.old_price}</p>
            <p>$ {product.new_price}</p>
            <p>{product.category}</p>
            <img src={cross_icon} className="listproduct-remove-icon" onClick={() => { deleteProduct(product.id) }} />
          </div>

        })}
      </div>
    </div>
  )
}

export default ListProduct