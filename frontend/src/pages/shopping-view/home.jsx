import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion"
import back from "../../assets/hero_man.png"
import man from "../../assets/man.png"
import women from "../../assets/women.png"
import kid from "../../assets/kid.png"
import { BabyIcon, ChevronsLeftIcon, ChevronsRightIcon, CloudLightningIcon, SectionIcon, ShirtIcon, UmbrellaIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllFilterdProduct } from '@/store/shop/product-slice'
import ShoppingProductTile from '@/components/shopping-view/product-tile'
import { Link,  } from 'react-router-dom'

function ShoppingHome() {
  //const slides = [banner1, banner2, banner3]
  const dispatch = useDispatch()
  const { productList } = useSelector(state => state.shoppingProducts)
  const categoryWithIcons = [
    { id: "men", label: "Men Cloathes", image: man, desc: "Man new collection", colors: "#F0E1E9" },
    { id: "women", label: "Women Cloathes", image: women, desc: "Best women clothes", colors: "#D1E0B6" },
    { id: "kids", label: "Kids Cloathes", image: kid, desc: "Kids collection", colors: "#B6D3E0" }

  ]

  useEffect(() => {
    dispatch(fetchAllFilterdProduct({ filterParams: {}, sortParams: "" }))
  }, [dispatch])
  const [currentSlide, setCurrentSlide] = useState(0)



  return (
    <div className='flex flex-col min-h-screen  '>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className=' pb-10 md:pb-0  relative flex items-center gap-36 bg-[#B2EBE2] w-full'>
        <img
          src={back}
          className=' hidden md:block w-auto h-auto object-contain translate-x-20 overflow-hidden '
        />
        <div className=' px-8 pt-10 md:pt-0 md:px-0 flex flex-col md:gap-3 gap-5  ' >
          <span id='titre-special' className=' text-blue-800 font-bold text-2xl md:text-3xl italic '> 60% Discount </span>
          <h1 className=' font-bold text-4xl md:text-8xl'>Winter <br /> Collection</h1>
          <h2 className=' md:font-light text-base font-mono  md:text-3xl italic'>Best Cloth Collection By 2020!</h2>
          <Link className=' hover:bg-[#023047] mt-3 py-3 w-[150px]  bg-blue-500 text-center text-white rounded-full' to="/shop/listing">Shop Now</Link>
        </div>
      </motion.div>

      <section className='px-10 py-10  bg-white'>
        <div className=' container mx-auto px-4'>
          <h2 className='text-4xl font-semibold text-center mb-8'>
            Shop by Category
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {categoryWithIcons.map((categoryItem) => (
              <Card
                style={{ backgroundColor: categoryItem.colors }}
              key={categoryItem.id} className="cursor-pointer hover:shadow-lg transition-shadow ">
                <CardContent className='flex flex-col md:flex-row items-center justify-center gap-1'>

                    <img src={categoryItem.image}
                      className='h-[250px] w-[250px] object-contain '
                    />

                  <div className=' flex flex-col gap-3    '>
                    <h2 className='font-semibold text-xl'>{categoryItem.label}</h2>
                    <span className='font-semibold text-gray-500 text-normal'>{categoryItem.desc}</span>
                   <Link className='' to="">Shop Collection</Link>

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </section>
      <section className='px-10 py-12 bg-white'>
        <div className=' container mx-auto px-4'>
          <h2 className='text-3xl font-bold text-center mb-4'>
            Product Feateres
          </h2>
          <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {productList.map((productItem) =>
              <ShoppingProductTile key={productItem._id} product={productItem} />)}

          </div>
        </div>
      </section>
    </div>
  )
}

export default ShoppingHome