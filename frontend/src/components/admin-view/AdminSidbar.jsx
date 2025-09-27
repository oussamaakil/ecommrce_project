import React, { Fragment } from 'react'
import { ArrowDownUp, ChartNoAxesCombined, CircleGauge, PackageSearch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Sheet, SheetContent, SheetFooter, SheetHeader } from '../ui/sheet';

function MenuAdimn() {
  const navigate = useNavigate()
  const AdminSidebarMenuItems = [
    {
      id: "dashboard",
      label: 'Dashboard',
      path: '/admin/dashboard',
      icon: <CircleGauge />
    },
    {
      id: "products",
      label: 'Products',
      path: '/admin/products',
      icon: <PackageSearch />
    },
    {
      id: "orders",
      label: 'Orders',
      path: '/admin/orders',
      icon: <ArrowDownUp />
    }
  ]

  return <nav className='flex mt-8  flex-col gap-5'>
    {AdminSidebarMenuItems.map(menuItem => <div onClick={() => navigate(menuItem.path)} className=
      ' flex items-center  gap-3 cursor-pointer text-xl rounded-md hover:bg-gray-100 hover:font-semibold ' key={menuItem.id}>
      {menuItem.icon}
      <span >{menuItem.label}</span>
    </div>)}
  </nav>
}

function AdminSidbar({ open, setOpen }) {

  const navigate = useNavigate()
  return (
    <Fragment>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side='left' className='w-64'>
          <div className=' flex flex-col h-full'>
            <SheetHeader >
                <div className="mt-6 flex flex-row items-center gap-2 ">
                  <ChartNoAxesCombined size={30} />
                <h1 className='text-lg cursor-pointer font-extrabold'> Admin Panel</h1>
                
                </div>
                 <MenuAdimn />
             

            </SheetHeader>
          </div>
           

          
        </SheetContent>

      </Sheet>
      <aside className=' hidden w-64 flex-col border-r p-6 lg:flex' >
        <div onClick={() => navigate('/admin/dashboard')} className='flex items-center gap-2 '>
          <ChartNoAxesCombined size={30} />
          <h1 className='text-xl cursor-pointer font-extrabold'> Admin Panel</h1>

        </div>
        <MenuAdimn />
      </aside>
    </Fragment>
  )
}

export default AdminSidbar