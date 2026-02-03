import React, { useContext, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { ShopContext } from '../../context/ShopContext'
import "./Checkout.css"
import { Link } from 'react-router-dom'

export default function Checkout() {
  const { getTotalBill, ProductFile, cartItem } = useContext(ShopContext)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card'); 

  const handlePaymentMethodChange = (event) => {
    setSelectedPaymentMethod(event.target.value);
  };
  return (
    <div className='order-page'>
      <Container>
        <div className='checkout-page'>
          <h1>Place Order</h1>
          <hr />
          <Row>

            <div className="cart-head" style={{ display: "flex" }}>
              <Col lg={6} md={10} sm={10} className='mx-auto '>Your Items</Col>
              

            </div>

          </Row>
          <hr />

          {ProductFile.map((inCart) => {
            if (cartItem[inCart.id] > 0) {
              return <div>
                <Row>
                  <div className='cart-item-data product-head'>
                    <Col lg={6} md={4} sm={10}><p >{inCart.name}</p></Col>

                    <Col lg={4} md={2} sm={1}> <p className='quantity'>{cartItem[inCart.id]}</p></Col>
                    <Col lg={4} md={2} sm={1}><p>${inCart.new_price * cartItem[inCart.id]}</p></Col>
                  </div>
                </Row>
              </div>
            }
          })}
        <hr />
        <div className="product-head">
                <p>Total Amount</p>
                <p className='amount'>${getTotalBill()}</p>
            </div>
            <hr/>
         
         <div className="payment-section">
         <div>
      <h1 style={{fontWeight:"500px"}}>Payment Method</h1>
        
        <div className='mode-payment'>
        <input 
          type="radio" 
          id="card" 
          name="paymentMethod" 
          value="card" 
          checked={selectedPaymentMethod === 'card'} 
          onChange={handlePaymentMethodChange} 
        />
        <label htmlFor="card">Credit/Debit Card</label>
      </div>
      <div className='mode-payment'>
        <input 
          type="radio" 
          id="paypal" 
          name="paymentMethod" 
          value="paypal" 
          checked={selectedPaymentMethod === 'paypal'} 
          onChange={handlePaymentMethodChange} 
        />
        <label htmlFor="paypal">PayPal</label>
      </div>
      <div className='mode-payment'>
        <input 
          type="radio" 
          id="upi" 
          name="paymentMethod" 
          value="upi" 
          checked={selectedPaymentMethod === 'upi'} 
          onChange={handlePaymentMethodChange} 
        />
        <label htmlFor="upi">UPI</label>
      </div>
      {/* Conditional rendering of payment form fields based on selected method */}
      {selectedPaymentMethod === 'card' && (
        <div className='mode-payment' style={{display:" flex",flexDirection:" column"}}>
          <label htmlFor="cardNumber">Card Number:</label>
          <input type="text" id="cardNumber" style={{width:"50%"}} />
          {/* Add more card details fields here (e.g., expiry date, CVV) */}
        </div>
      )}
      {/* Add more conditional blocks for PayPal, UPI, etc. */}
      <Link to={"/"} > <button className='payment-btn' onClick={()=>alert("order placed successfully")}>Proceed to Payment</button></Link>
    </div>
         </div>
        
        
        </div>
      </Container>
    </div>
  )
}
