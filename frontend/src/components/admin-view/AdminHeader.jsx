import React from 'react'
import { Menu, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { useDispatch } from 'react-redux';
import {logOutUser} from "@/store/auth-slice/index"

function AdminHeader({setOpen}) {
    const dispatch = useDispatch()
  function handleLogOut () {
      dispatch(logOutUser())
  }
  return (
    <header className=' flex items-center justify-between px-4 py-3 border-b'>
       <Button onClick={()=>setOpen(true)} className='lg:hidden sm:block'>
        <Menu />
        <span className='sr-only'>Menu</span>
      </Button>
      <div className='flex flex-1 justify-end'>
        
        <Button onClick={handleLogOut} className=" inline-flex items-center px-4 tx-sm rounded-md gap-2 font-meduim shadow-amber-50">
          <LogOut /> 
          Logout
        </Button> 
      </div>
    </header>
  )
}

export default AdminHeader