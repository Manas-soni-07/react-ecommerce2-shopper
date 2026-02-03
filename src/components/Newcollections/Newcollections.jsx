import React from 'react'
import './Newcollections.css'
import new_collection from "../asset/new_collections"
import { Item } from '../item-props/Item'
import { Col, Container, Row } from 'react-bootstrap'

export default function Newcollections() {
    return (
        <Container>
        <div className='Newcollections'>
            <h1 className='heading_nc'>NEW COLLECTIONS <hr /></h1>

            <Row className="collections"> {/* Use Row for responsive grid */}
                {new_collection.map((item, i) => (
                    <Col key={i} lg={3} md={4} sm={6} xs={12} className="item-col"> {/* Responsive columns */}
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
        </div>
        </Container>
    )
}