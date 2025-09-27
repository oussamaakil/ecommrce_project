import React from 'react'
import { Dialog, DialogContent } from '../ui/dialog'
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { useDispatch, useSelector } from 'react-redux';
import { StarIcon } from 'lucide-react';
import { Input } from '../ui/input';
import { addToCart, fetchCartItems } from '@/store/shop/cart-slice';
import { toast } from "sonner"
import { setProductDetails } from '@/store/shop/product-slice';

function ProductDetailsDialog({ open, setOpen, productDetails }) {
    const { user } = useSelector(state => state.auth)
    const dispatch = useDispatch()

    function handleAddToCard(getCurrentProductId) {
    dispatch(addToCart({ userId: user.id, productId: getCurrentProductId, quantity: 1 }))
      .then((data) => {
        if (data.payload.success) {
          dispatch(fetchCartItems({ userId: user.id }));
          toast(' Product has been created ', {

          }
          )
        }
      });
  }

  function handleDialogClose() {
    setOpen(false)
    dispatch(setProductDetails())
  }
    if (!productDetails) return null;
    return (


        <Dialog open={open} onOpenChange={handleDialogClose}>
            <DialogContent className=" flex flex-col items-center justify-center sm:grid sm:grid-cols-2 h-au gap-8 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw] p-4 sm:p-12 max-h-[90vh] overflow-y-auto ">
                <div className=' relative overflow-hidden rounded-lg flex justify-center'>
                    <img
                        src={productDetails.image}
                        alt={productDetails.title}
                        width={600}
                        height={600}
                        className='aspect-square w-full h-full object-cover'
                    />
                </div>
                <div  >
                    <div className='flex flex-col mb-2 gap-1 '>
                        <h1 className='text-3xl font-extrabold text-center '>{productDetails.title}</h1>
                        <p className=' mb-5 mt-4 font-normal text-lg text-gray-500'> {productDetails.description}</p>
                        <p className='text-lg font-bold '>{productDetails.price} DA</p>
                    </div>
                    <div className='flex items-center gap-1'>
                        <StarIcon className='h-5 w-5 ' />
                        <StarIcon className='h-5 w-5' />
                        <StarIcon className='h-5 w-5' />
                        <StarIcon className='h-5 w-5' />
                        <StarIcon className='h-5 w-5' />
                          <span className='mx-1 my-1 text-xl font-semibold text-gray-500'>(4.5)</span>
                    </div>
                  
                    <div className=' my-5'>
                        <Button onClick={()=>handleAddToCard(productDetails._id)} className="w-full">
                            Add to Card
                        </Button>
                    </div>
                    <Separator />
                    <div className='max-h-[300px] overflow-auto' >
                        <h2 className='text-xl font-bold mb-4'>Reviews</h2>
                        <div className='grid gap-6'>
                            <div className='flex gap-4 '>
                                <Avatar className="w-10 h-10 border">
                                    <AvatarFallback className="font-bold">
                                        {user.userName[0].toUpperCase() + user.userName[1].toUpperCase()
                                        }
                                    </AvatarFallback>
                                </Avatar>
                                <div className='grid gap-1'>
                                    <div className='flex items-center gap-2'>
                                        <h3 className='font-bold '> {user.userName}</h3>
                                    </div>
                                    <div className='flex items-center gap-1'>
                                        <StarIcon className='h-5 w-5 ' />
                                        <StarIcon className='h-5 w-5' />
                                        <StarIcon className='h-5 w-5' />
                                        <StarIcon className='h-5 w-5' />
                                        <StarIcon className='h-5 w-5' />
                                    </div>
                                    <p className=' font-serif text-lg font-semibold text-gray-500'>This product is awsome</p>
                                </div>

                            </div>
                            
                        </div>
                    </div>
                    <div className='mt-2 flex gap-2'>
                        <Input placeholder='Write a review'/>
                        <Button>Submit</Button>
                        
                    </div>
                </div>

            </DialogContent>


        </Dialog>
    )
}

export default ProductDetailsDialog