import React from 'react'
import { Card, CardContent, CardFooter } from '../ui/card'
import { Button } from '../ui/button'

function AdminProductTile({ product, setOpenCreateProduct, setFormData, handleDeleteProduct, setCurrentProductId }) {
    return (
        <Card className='overflow-hidden rounded-lg p-0'>
            <div>
                <img
                    src={product.image}
                    alt={product.title}
                    className='w-full h-[400px] object-center object-cover ' />
            </div>
            <CardContent>
                <h2 className='tx-xl mb-2 font-semibold'>{product.title}</h2>
                <span className='tx-lg font-semibold '>DA {product.price}</span>
            </CardContent>
            <CardFooter className='flex justify-between items-center mb-3'>
                <Button onClick={() => {
                    setOpenCreateProduct(true)
                    setFormData(product)
                    setCurrentProductId(product._id)

                }}>Edit</Button>
                <Button onClick={() => {
                    handleDeleteProduct(product._id)
                    

                }}>Delete</Button>

            </CardFooter>

        </Card>
    )
}

export default AdminProductTile