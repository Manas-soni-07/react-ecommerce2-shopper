import React from 'react'
import data_product from "../asset/data"
import './Popular.css'
import { Item } from '../item-props/Item'
import { Col, Container, Row } from 'react-bootstrap'
export default function Popular() {
    return (
        <div className='popular'>
        <Container>
            <h1 className='heading'>POPULAR IN WOMEN <hr /></h1>

            <Row className="popular-item"> {/* Use Row for responsive grid */}
                {data_product.map((item, i) => (
                    <Col key={i} lg={3} md={3} sm={6} xs={12} className="item-col"> {/* Responsive columns */}
                        <Item
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            new_price={item.new_price}
                            old_price={item.old_price}
                        />
                    </Col>
                ))}
            </Row>
        </Container>
    </div>
    )
}
