import React from 'react'
import { Button } from '../ui/button'
import { Minus, Plus, Trash } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCartItem, updateCartQuantity } from '@/store/shop/cart-slice'

function UserCartItemsContent({ cartItem }) {
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  
  
    //DELETE cart items
  function handleCartItelDelete(getCartItem) {
    dispatch(deleteCartItem({ userId: user.id, productId: getCartItem.productId }))

  }

  //update quantity
    function handleUpdateCartItem(getCartItem, typeOfAction) {
        dispatch(updateCartQuantity({ userId: user.id, productId: getCartItem.productId, quantity:
          typeOfAction === "add" ?
          getCartItem.quantity + 1 :
          getCartItem.quantity  - 1

         }))
    }

  console.log(cartItem, "oussama")
  return (
    <div className='flex items-center space-x-4'>
      <img
        src={cartItem.image}
        alt={cartItem.title}
        className='w-20 h-20 object-cover rounded' />

      <div className='  flex-1 '>
        <h3 className='font-bold'>{cartItem.title}</h3>
        <div className='flex items-center gap-2'>
          <Button onClick={()=> handleUpdateCartItem(cartItem,'minus')} disabled={cartItem.quantity === 1 } variant='outline' size="icon" className='h-8 w-8 rounded'>
            <Minus className='w-4 h-4' />
            <span className='sr-only'>Decrease</span>
          </Button >
          <span className='font-semibold'>{cartItem.quantity}</span>
          <Button onClick={()=> handleUpdateCartItem(cartItem,'add')}  variant='outline' size="icon" className='h-8 w-8 rounded'>
            <Plus className='w-4 h-4' />
            <span className='sr-only'>Decrease</span>
          </Button >
        </div>
      </div>
      <div className='flex flex-col items-end '>
        <p className='font-semibold'>{(cartItem.price * cartItem.quantity).toFixed(2)}</p>

        <Trash onClick={() => handleCartItelDelete(cartItem)} className='cursor-pointer mt-1' size={20} />
      </div>
    </div>)
}

export default UserCartItemsContent