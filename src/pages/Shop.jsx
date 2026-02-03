import React from 'react'
import Bannershop from '../components/shop-banner/Bannershop'
import Popular from '../components/popular/Popular'
import Newcollections from '../components/Newcollections/Newcollections'
import Offers from '../components/Offers/Offers'
import Newletter from '../components/Newletter/Newletter'
export default function Shop() {
  return (

    <>
      <Bannershop/>
      <Popular/>   
      <Offers/>
      <Newcollections/>
      <Newletter/>
    </>
  )
}
