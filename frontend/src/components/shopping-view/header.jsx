import { House, LogOut, Menu, ShoppingCart, UserRound } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet'
import { Button } from '../ui/button'
import { useDispatch, useSelector } from 'react-redux'
import { shopingViewHeaderMenuItems } from "@/config/index"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { logOutUser } from "@/store/auth-slice/index"
import UserCartWrapper from './cart-wrapper'
import { fetchCartItems } from '@/store/shop/cart-slice'
function MenuItems() {
  return (
    <nav className='flex flex-col lg:flex-row gap-3  lg:gap-6 mb-3 lg:mb-0 lg:mt-0 mt-8 items-center '>
      {
        shopingViewHeaderMenuItems.map(menuItem => <Link className='tx-sm font-medium  hover:text-blue-600' key={menuItem.id} to={menuItem.path}>{menuItem.label}</Link>)
      }
    </nav>
  )
}

function HeaderRightContent() {
  const { user } = useSelector(state => state.auth)
  const { cartItems } = useSelector(state => state.shoppingCart)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openCartSheet, setOpenCartSheet] = useState(false)

  function handleLogOut() {
    dispatch(logOutUser())
  }

  useEffect(()=>{
    dispatch(fetchCartItems({userId: user.id}))
  }, [dispatch])

  return (

    <div className='flex  items-center lg:flex-row flex-col gap-4'>
      <Sheet open={openCartSheet} onOpenChange={()=> setOpenCartSheet(false)}>
        <Button onClick={() => setOpenCartSheet(true)} variant='outline' size="icon">
          <ShoppingCart className='h-6 w-6' />
          <span className='sr-only'>User cart</span>
        </Button>
        <UserCartWrapper cartItems={cartItems && cartItems.items && cartItems.items.length > 0 ?
          cartItems.items : []
        }/>
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="bg-black">
            <AvatarFallback className='bg-black text-center text-white font-extrabold'>
              {user.userName[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent side='right' className='w-56 '>

          <DropdownMenuLabel>Logged in as {user.userName} </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate('/shop/account')}>
            <UserRound className=' mr-2 h-4 w-4' />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogOut}>
            <LogOut className='mr-2 h-4 w-4' />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function ShoppingHeader() {
  const { isAuthenticated } = useSelector(state => state.auth)
  console.log(isAuthenticated);

  return (
    <header className='  sticky top-0 z-40 w-full border-b '>
      <div className=' flex items-center h-16 justify-between px-4 md:px-6'>
        <Link className='flex items-center gap-2' to='/shop/home'>
          <House />
          <span id='titre' className=' text-xl font-semibold   '> adeline.</span>
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className='lg:hidden' >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side='left' className="w-full max-w-xs">
            <MenuItems />
            <HeaderRightContent />
          </SheetContent>

        </Sheet>
        <div className='hidden lg:block'> <MenuItems /></div>
        <div className='hidden lg:block'>
          <HeaderRightContent />
        </div>

      </div>
    </header>
  )
}

export default ShoppingHeader