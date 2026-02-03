import React from 'react'
import "./bannershop.css"
import hand_icon from "../asset/hand_icon.png"
import model from "../asset/hero_image.png"
import Button from 'react-bootstrap/Button'
import { FaArrowRightLong } from 'react-icons/fa6'
import { Col, Container, Row } from 'react-bootstrap'


export default function Bannershop() {
  return (
    <>
       <Container fluid> {/* Use fluid container for full width */}
            <Row className='main'>
                <Col md={6} className='left'> {/* Left side takes 6 columns on medium screens */}
                    <div className='left_cont'>
                        <h5>NEW ARRIVALS ONLY</h5>
                        <h1 className='para'>
                            new  {/* Added alt text */}
                            collections for everyone <img src={hand_icon} height={'78px'} alt="Hand Icon" />
                        </h1>
                        <Button variant="danger" size="lg" className='my-3'>
                            Latest Collection <FaArrowRightLong />
                        </Button>
                    </div>
                </Col>
                <Col md={6} className='right'> {/* Right side takes 6 columns on medium screens */}
                    <img className='img-fluid' src={model} alt="Model" /> {/* Use img-fluid for responsive image */}
                </Col>
            </Row>
        </Container>
    </>
  )
}
