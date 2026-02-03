import React, { use, useContext, useState } from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { FaCartShopping } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import "./Topbar.css"
import logo from "../asset/logo.png"
import { ShopContext } from '../context/ShopContext'

export default function TopBar() {
  const [menu ,setMenu] =useState("shop")
  const{cartCounter}=useContext(ShopContext)
  return (
    <div >

      <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand  className='nav-brand'><Link to={"/"} style={{display:"flex"}}>
            <img src={logo} height={"45px"}   /><p>SHOPPER</p>
          </Link></Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" className='ms-auto' />
          <Navbar.Collapse id="responsive-navbar-nav" >
            <Nav className="mx-auto nav-style">
              <Nav.Link className='mx-2'><Link to={"/"} onClick={()=>{setMenu("shop")}} > Shop  </Link> {menu==="shop"?<hr/>:<></> } </Nav.Link>
              <Nav.Link className='mx-2'><Link to={"/men"} onClick={()=>{setMenu("mens")}}> Men </Link> {menu==="mens"?<hr/>:<></> }</Nav.Link>
              <Nav.Link className='mx-2'><Link to={"/women"} onClick={()=>{setMenu("womens")}}> Women</Link>  {menu==="womens"?<hr/>:<></> }</Nav.Link>
              <Nav.Link className='mx-2' ><Link to={"/kids"} onClick={()=>{setMenu("kids")}}> Kids </Link> {menu==="kids"?<hr/>:<></> }</Nav.Link>

            </Nav>
            <Nav className='nav-style'>

<Button className='rounded-pill btn' >
  <Link to={"/signup"}>
    SignUp
  </Link>

</Button>
</Nav>
  
          </Navbar.Collapse>
          <Nav className='nav-style'>
      
<Nav.Link className='ms-4' >
  <Link to={"/cart"}>   <FaCartShopping size={25} />
  <div className="nav-counter">{cartCounter()}</div>
  </Link>
</Nav.Link>
</Nav>
        </Container>
      </Navbar>
    </div>
  )
}
