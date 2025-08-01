import React from 'react'
import "../../App.css";  // ✅ Correct (Moves up two levels)
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';


const Navbar = () => {

  const {cartItems}=useCart()

  return (
    <div className='nav-bar section'>


    <div className='nav-section'>

      <div className='title'>
        <h2>E-Mart</h2>
      </div>

      <div className='search'>
     <input type="text"  placeholder='serch'/>
      </div>

        <div className='user'>

            <div className='user-detail'>
                sign in /sign up
            </div>

        </div>
        
            <Link to='/cart'>
            <div className='cart'>
                cart 
                <span>
                  {cartItems.length}
                </span>
            </div>
            </Link>
        </div>

         
         
            <div className='subMenu'>
            <ul>
              <Link to='/mobiles'> <li>Mobiles</li></Link>
            
             <Link to='/computers' ><li>Computers</li></Link> 

              <Link to='/ac'><li>Ac</li></Link>

              <Link to='/furniture'><li>Furniture</li></Link>

            <Link to='/books'>  <li>Books</li></Link>

              <Link to='/watches'><li>Watchs</li></Link>

             <Link to='/fridges'> <li>Fridges</li></Link>

             <Link to='/men'> <li>Men Wear</li> </Link>

             <Link to='/speakers'> <li>Speakers</li></Link>
             
             <Link to='/kitchen'><li>Kitchen</li></Link>

             <Link to='/tvs'><li>TV's</li></Link>

             <Link to='/woman'><li>Woman Wear</li></Link>
             
              
             
              
            </ul>
            </div>
       </div>
       
    
  )
}

export default Navbar
