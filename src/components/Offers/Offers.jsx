import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import "./Offers.css"
import exclucive_image from "../asset/exclusive_image.png"
export default function Offers() {
  return (
    <div>
      <Container> {/* Use Container for responsive width */}
        <Row className='offers'>
            <Col md={6} className="offers-left"> {/* Left side */}
                <h1 className='heading_one'>Exclusive</h1>
                <h1 className='heading_two'>Offers For You</h1>
                <p className='pline'>ONLY ON BEST SELLERS PRODUCTS</p>
                <button className='left_btn'>Check now</button>
            </Col>
            <Col md={6} className="offers-right"> {/* Right side */}
                <img className='img-fluid' src={exclucive_image} alt="Exclusive Offer" /> {/* Responsive image */}
            </Col>
        </Row>
    </Container>
    </div>
  )
}
