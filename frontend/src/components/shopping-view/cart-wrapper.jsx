import React from 'react'
import { SheetContent, SheetHeader, SheetTitle } from '../ui/sheet'
import { Button } from '../ui/button'
import UserCartItemsContent from './cart-items-content'
import { current } from '@reduxjs/toolkit'

function UserCartWrapper({ cartItems }) {
  const TotalCartAmount =
    cartItems && cartItems.length > 0 ?
      cartItems.reduce(
        (sum, currentItem) =>
          sum + currentItem.price * currentItem.quantity,0
      )
      : 0

  return (
    <SheetContent className='  sm:max-w-md'>
      <SheetHeader>
        <SheetTitle>Your card </SheetTitle>
      </SheetHeader>
      <div className='mt-1 mx-6 space-y-1'>
        {cartItems && cartItems.length > 0 ?
          cartItems.map(item => <UserCartItemsContent cartItem={item} />) : null}
      </div>
      <div className='mt-1 space-y-1'>
        <div className='flex justify-between mx-6'>
          <span className='font-bold'>Total</span>
          <span className='font-bold'>{TotalCartAmount}</span>
        </div>
      </div>
      <Button className=' mx-6  '>CheckOut</Button>
    </SheetContent>
  )
}
export default UserCartWrapper