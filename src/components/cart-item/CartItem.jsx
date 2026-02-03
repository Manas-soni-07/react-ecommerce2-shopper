import React, { useContext } from 'react'
import { ShopContext } from '../../context/ShopContext'
import { FaX } from 'react-icons/fa6'
import "./CartItem.css"
import { Button, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function CartItem() {
    const {getTotalBill, ProductFile , cartItem , removeCartItem} = useContext(ShopContext)
    return (
    <div className='cart-page'>
            <Row>
                
        <div className="cart-head top" style={{ textAlign:"center" , alignItems:"center"}}>
      {/* <Col lg={1} md={1} sm={1}>Products</Col>
      <Col lg={4} md={4} sm={7}>Title</Col>
      <Col lg={1} md={1} sm={1}>Price</Col>
      <Col lg={2} md={2} sm={1}>Quantity</Col>
      <Col lg={2} md={2} sm={1}>Total</Col>
      <Col lg={1} md={1} sm={1}>Remove</Col> */}
      <h2 style={{textAlign:"center"}}> Your Items</h2>
      </div>
      
      </Row>
      <hr />
{ProductFile.map((inCart)=>{
    if(cartItem[inCart.id]>0){
        return <div>
            <Row>
            <div className='cart-item-data cart-head'>
               <Col lg={1} md={1} sm={1}> <img src={inCart.image} className='cart-product-image' /></Col>
                <Col lg={4} md={4} sm={4}><p>{inCart.name}</p></Col>
                <Col lg={1} md={1} sm={1}><p style={{marginLeft:"10px"}}>${inCart.new_price}</p></Col>
                <Col lg={2} md={2} sm={2}> <button className='cart-quantity'>{cartItem[inCart.id]}</button></Col>
                <Col lg={2} md={2} sm={2}><p>${inCart.new_price*cartItem[inCart.id]}</p></Col>
                <Col lg={1} md={1} sm={1}><i onClick={()=>removeCartItem(inCart.id)}><FaX/></i></Col>
                <hr/>

            </div>
            </Row>
        </div>
    }
})}
<hr />
<div className="bill-section">
    <div className="cart-total">
        <h1>Cart Totals</h1>
        <div>
            <div className="cart-item-total">
                <p>Subtotal</p>
                <p>${getTotalBill()}</p>
            </div>
            <hr />
            <div className="cart-item-total">
                <p> Shipping Fee</p>
                <p>Free</p>
            </div>
            <div className="cart-item-total">
                <p>Total</p>
                <p>${getTotalBill()}</p>
            </div>
        </div>
        <button className='cartbtn' ><Link to={"/checkout"} style={{textDecoration:"none" ,color:"white"}}> Proceed To Checkout </Link></button>
    </div>
    

    <div className="cart-code">
        <p>If you have a promocode , Enter it here</p>
        <div className="cart-promo">
            <input type="text" placeholder='coupon' />
            <button>Submit</button>
        </div>
    </div>
    
</div>


    </div>

  )
}
