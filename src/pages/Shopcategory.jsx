 import React, { useContext } from 'react'
 import "./css-files/ShopCategory.css"
 import { ShopContext } from '../context/ShopContext'
 import { FaAngleDown } from 'react-icons/fa6'
 import {  Button, Col, Container, Row } from 'react-bootstrap'
 import { Item } from '../components/item-props/Item'



const Shopcategory = (props) => {
    const {ProductFile} = useContext(ShopContext)

  return (
    <div>
      <div className='shop-category'>
         <Container>
      <div className='shop-banner'> <img src={props.banner}  alt='hello' width={"100%"}/></div>

       <div className='sort-product-num'>
 <p>
     <span>showing 1 of 12</span> out of 36 products...
 </p>
       <div className='sort-images'>
 Sort By <FaAngleDown />
       </div>
       </div>
<div className="shop-products">
     <Row> 
       
 { 
ProductFile.map((item,i) =>{
  if(props.category===item.category){
  return <Col lg={3} md={4} sm={6} style={{gap:"30pnpmx" }} className='mx-auto'> <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} /></Col>
}else{
  return null;
}
})
}

</Row>
</div>
<div style={{padding:"10px auto"}} className=" explore">
<Button variant="light" className=' btn'>Explore</Button>
</div>
    </Container>
    </div>
    </div>
  )
}
export default Shopcategory
