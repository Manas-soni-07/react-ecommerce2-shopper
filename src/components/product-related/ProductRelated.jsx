import React from 'react'
import { Item } from '../item-props/Item'
import { Container } from 'react-bootstrap'
import "./ProductRelated.css"
import data_product from '../asset/data'

export default function ProductRelated() {
  return (
    <div className='related-product'>
    <Container>
<h1 className='heading'>Related Products <hr/></h1>

<div className="related-item">
{data_product.map((item, i) => {
    return <Item  key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
}
)}



</div>
</Container>
</div>
  )
}
