import React, { useContext } from 'react'
import star from "../asset/star_icon.png"
import half_star from "../asset/star_dull_icon.png"
import { Button, Col, Container, Row } from 'react-bootstrap';
import "./ProductDetails.css"
import { ShopContext } from '../../context/ShopContext';


export default function ProductDetails(props) {
  const { product } = props;
  const {addCartItem}=useContext(ShopContext)
  return (
    <>

<Container>
        <Row className='product-details'>
          <Col xs={12} md={6} className="left-section">
            
            <div className="product-big-img">
              <img src={product.image} alt="Product main" className="img-fluid" />
            </div>

            <Row className="product-small-img"> 
              {product.images && product.images.length > 0 ? (
                product.images.map((image, index) => (
                  <Col xs={3} key={index}>
                    <img src={image} alt={`Product small ${index + 1}`} className="img-fluid" />
                  </Col>
                ))
              ) : (
                [1, 2, 3, 4].map((index) => (
                  <Col xs={3} key={index}>
                    <img
                      src={product.image}// Placeholder image
                      alt={`Product small ${index}`}
                      className="img-fluid"
                    />
                  </Col>
                ))
              )}
            </Row>
          </Col>
          <Col xs={12} md={6} className="right-section">
            <h1>{product.name}</h1>
            <div className="ratings">
              <img src={star} alt="Star"/>
              <img src={star} alt="Star"/>
              <img src={star} alt="Star"/>
              <img src={star} alt="Star"/>
              <img src={half_star} alt="Half Star"/>
              (219)
            </div>
            <div className="price-section">
              <div className='old-price'>${product.old_price}</div>
              <div className='new-price'>${product.new_price}</div>
            </div>
            <div className="product-description">
              {/* Make description dynamic */}
              {product.description ||
                "A lightweight, usually knitted pullover shirt, close-fitting and with a round neckline and short sleeves worn as an undershirt or outer garment."}
            </div>
            <div className="product-sizes">
              <h1>Select Size</h1>
              <div className="product-size-category">
                {/* Make sizes dynamic */}
                {product.sizes && product.sizes.length > 0 ? (
                  product.sizes.map((size, index) => (
                    <div key={index}>{size}</div>
                  ))
                ) : (
                  <>
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                  </>
                )}
              </div>
            </div>
            <Button onClick={() => addCartItem(product.id)} className='add-btn' variant='danger'>
              ADD TO CART
            </Button>
            <p className='product-category'>
              <span>Category :</span>{product.category || "Womens , T-shirt , crop-top"}
            </p>
            <p className='product-category'>
              <span>Tags :</span>{product.tags || "Modern , Latest"}
            </p>
          </Col>
        </Row>
      </Container>
    </>
  )
}
