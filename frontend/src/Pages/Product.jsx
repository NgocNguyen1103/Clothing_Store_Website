import React, {useContext} from 'react';
import { ShopContext } from '../Context/ShopContext'
import {useParams} from 'react-router-dom' //a hook use to get the pamameter from the URL
import Breadcrum from '../Component/Breadcrum/Breadcrum';
import ProductDisplay from '../Component/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Component/DescriptionBox/DescriptionBox';
import RelatedProduct from '../Component/RelatedProduct/RelatedProduct';

const Product = () => {

  const {all_product} = useContext(ShopContext)
  
  
  // the Contect return a property all_product from ShopContext ( an array of object) and asign it ot a variable with the same name

  const {productId} = useParams(); 
  //After click on the item (<link> on item.jsx), website will visit the URL for that item

  // useParams will get the paras in that item and return an object contain productId

  const product = all_product.find((e) => e.id === Number(productId)) 
  
  //the above line code will look through the all_product array, an find the product object (denote by e) which has the id similar with the id inside the URL
  // and then asign the found object to proudct object (having id, name, category, ...)
  // product infor inside the object will be used in the detailed page for that product

  return (
    <div>
      <Breadcrum product={product}/> 
      {/* Breadcrum component have the attr product with the value of an object product 
          we have to use props = product properties to generate the Breadcrum from Breadcrum.jsx*/}

      <ProductDisplay product={product}/>
      {/*The same as Breadcrum, ProductDisplay will generate the detailed infor page of a single product
        it need infor from the product object  */}

      {/* Descipttion component from DescriptionBox.jsx, no props is need for this one */}
      <DescriptionBox />

       {/* Related Product component fom RelatedProduct.jsx  */}
      <RelatedProduct />
    </div>
  )
}

export default Product