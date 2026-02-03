import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useParams } from 'react-router-dom'
import ProductPath from '../components/product-path/ProductPath';
import ProductDetails from '../components/product-details/ProductDetails';
import { Container } from 'react-bootstrap';
import ProductDescription from '../components/product-description/ProductDescription';
import ProductRelated from '../components/product-related/ProductRelated';



export default function Product() {
  const {ProductFile}=useContext(ShopContext)
  const {productID} =useParams();
  const product = ProductFile.find((pid) =>pid.id===Number(productID))
  return (
    <div>
      <Container>
      <ProductPath product={product} />
      <ProductDetails product={product}/>
      <ProductDescription />
      <ProductRelated/>
      
      </Container>
    </div>
  )
}
