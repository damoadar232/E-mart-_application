import React from 'react'
import { useParams } from 'react-router-dom'
import { mobileData } from '../data/mobiles'
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';

const MobileSingle = () => {

    const {id}=useParams();

    const {addToCart,cartItems}=useCart()
    const product=mobileData.find((item)=>item.id ===id)
    if (!product) {
        return <h2>Product not found</h2>;
    }
    
  return (
   <>
    <Navbar/>
    <div className='ind-section'>
        <div className='ind-image'>
        <img src={product.image} />
        </div>

      <div className='ind-details  space'>
      <div className='ind-model'>
         <h3>{product.model}</h3>
        </div>

       <div className='ind-company'>
         <h2>{product.company}</h2>
       </div>
        <div className='ind-price'>
            <h2>Price : {product.price}</h2>
        </div>

        <div className='ind-desc'>
               <p>
                {product.description}
               </p>
        </div>

        <button onClick={()=>addToCart(product)}>Add to Cart</button>
      </div>
      
    </div>
   </>
  )
}

export default MobileSingle



