import React from 'react'
import "./ProductPath.css"
import { FaArrowRight, Fa, FaChevronRight } from 'react-icons/fa6';

export default function ProductPath(props) {
  const {product} = props;
    return (
    <div className='product-path'>
      HOME <FaChevronRight/> SHOP <FaChevronRight/> {product.category} <FaChevronRight/> {product.name} 
    </div>
  )
}
