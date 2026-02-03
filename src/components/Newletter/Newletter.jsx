import React from 'react'
import './Newletter.css'
import { Container } from 'react-bootstrap'

export default function Newletter() {
  return (
    <Container>
      <div className='Newletter' style={{marginTop:"40px"}}>
        <div className="nl_main">
          <h1 className='heading_nl'>Get Exclusive Offer On Your Email</h1>
          <p className='nl_p'>Subscribe to our newletter and stay updated</p>

          <div className='email-form'>
            <input type="text" placeholder='Your Email id' />
            <button className='nl_btn'>Subscribe</button>
          </div>
        </div>
      </div>
    </Container>


  )
}
