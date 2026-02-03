import React from 'react'
import { Col, Container, Row, Stack } from 'react-bootstrap'
import logo_big from "../asset/logo_big.png"
import './Footer.css'
import { Link } from 'react-router-dom'
import { FaInstagram, FaPinterest, FaWhatsapp } from 'react-icons/fa6'

export default function Footer() {
  return (
    <div className='footer'>
    <Container>
        <Stack gap={3}> {/* Add gap between Stack items */}
            <div className="mx-auto image text-center"> {/* Center content and add text-center */}
                <img src={logo_big} height={"70px"} alt="Logo" /> {/* Added alt text */}
                <h1>SHOPPER</h1>
            </div>

            <div className="mx-auto">
                <Row className="justify-content-center"> {/* Center links on all screen sizes */}
                    <Col xs={12} md={12} className='links-footer'> {/* Responsive columns for links */}
                        <Link to={'/company'}>Company</Link>
                        <Link to={'/products'}>Products</Link>
                        <Link to={'/offices'}>Offices</Link>
                        <Link to={'/about'}>About</Link>
                        <Link to={'/contact'}>Contact</Link>
                    </Col>
                </Row>
            </div>

            <div className="mx-auto">
                <div className='icon text-center'> {/* Center icons */}
                    <FaInstagram className='mx-3' size={24} />
                    <FaPinterest className='mx-3' size={24} />
                    <FaWhatsapp className='mx-3' size={24} />
                </div>
            </div>

            <hr />

            <div className="mx-auto rights text-center"> {/* Center text */}
                <p>copyright @ 2023 - All Rights Reserved</p>
            </div>
        </Stack>
    </Container>
</div>
  )
}
