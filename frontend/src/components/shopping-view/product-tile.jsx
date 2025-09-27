import React from 'react'
import { Card, CardContent, CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { brandOptionsMap, categoryOptionMap } from '@/config'






function ShoppingProductTile({ product, handleGetProductDetails, handleAddToCard }) {

    console.log(product, 'produic')
    return (
        <Card className="w-full max-w-xs sm:max-w-sm mx-auto overflow-hidden rounded-lg shadow hover:shadow-md transition p-0">
            {/* Le conteneur de l'image doit être 'relative' pour que le badge soit bien positionné */}
            <div onClick={() => handleGetProductDetails(product._id)} className="relative w-full ">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full  object-cover h-[350px]"
                />
                <Badge className="absolute top-2 left-2 bg-blue-500 hover:bg-blue-600 text-white text-sm px-2 py-1">
                    {product.price} DA
                </Badge>
            </div>

            <CardContent className="flex flex-col gap-2 mt-0 py-2 px-4">
                <h2 className="text-base text-center font-semibold text-black">{product.title}</h2>
                <div className='flex justify-between '>
                    <span className="text-[16px] font-semibold text-gray-600">{categoryOptionMap[product.category.toLowerCase()]}</span>
                    <span className="text-[16px] font-semibold text-gray-600">{brandOptionsMap[product.brand.toLowerCase()]}</span>
                </div>
            </CardContent>

            <CardFooter className="p-4 pt-0">
                <Button onClick={()=> handleAddToCard(product._id)} className="w-full">
                    Add to cart
                </Button>
            </CardFooter>
        </Card>
    )
}

export default ShoppingProductTile
