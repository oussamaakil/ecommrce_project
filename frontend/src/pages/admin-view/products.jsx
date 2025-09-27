
import ImageUpload from '@/components/admin-view/image-upload'
import CommonForm from '@/components/common/form'
import { Button } from '@/components/ui/button'
import { toast } from "sonner"
import { SheetContent, SheetHeader, SheetTitle, Sheet } from '@/components/ui/sheet'
import { productFormControls } from '@/config'
import { getProductsList, addNewProduct, updateProduct, deleteProduct } from '../../store/admin/product-slice/index'
import React, { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import AdminProductTile from '@/components/admin-view/product-tile'


const initialData = {
  image: "",
  title: "",
  description: "",
  price: "",
  stock: "",
  category: "",

}

function AdminProducts() {

  const [openCreateProduct, setOpenCreateProduct] = useState(false)
  const [formData, setFormData] = useState(initialData)
  const [errorMessage, setErrorMessage] = useState("");
  const [imageUploaded, setImageUploaded] = useState(null)
  const [imageUrl, setImageUrl] = useState("")
  const [imageLoadingState, setImageLoadingState] = useState(false)
  const [currentProductId, setCurrentProductId] = useState(null)
  const { productList } = useSelector(state => state.adminProducts)
  const dispatch = useDispatch()


  // DELETE PRODUCT
  function handleDeleteProduct(currentProductId) {
    dispatch(deleteProduct({ id: currentProductId }))
      .then((data) => {
        if (data?.payload?.success) {
          
          dispatch(getProductsList())
        } 
      })
  }

  //ADD AND UPDATE PRODUCT
  async function onSubmit(event) {
    event.preventDefault()
    //edit product
    if (currentProductId !== null) {
      dispatch(updateProduct({
        id: currentProductId,
        formData: {
          ...formData,
          image: imageUrl
        }

      })).then((data) => {
        console.log(data.payload)
        if (data.payload.success) {
          dispatch(getProductsList())
          setOpenCreateProduct(false)
          setImageUploaded(null)
          setImageUrl("")
          setCurrentProductId(null)
          setFormData(initialData)
          
        }
      })

      return //  Ici on arrête toute la fonction si c'était une édition
    }

    //  Créer un nouveau produit
    dispatch(addNewProduct({
      ...formData,
      image: imageUrl
    })).then((data) => {
      if (data.payload.success) {
        dispatch(getProductsList())
        setOpenCreateProduct(false)
        setImageUploaded(null)
        setImageUrl("")
        setFormData(initialData)
        
      }
    })
  }

  // disable button in add until form is full 
  function isFormValid() {
    return Object.entries(formData)
      .every(([key, value]) => {
        if (typeof value === 'number' || typeof value === 'string') {
          return value.toString().trim() !== ''
        }
        return Boolean(value)
      })

  }


  useEffect(() => {
    dispatch(getProductsList())
  }, [dispatch])


  useEffect(() => {
    if (imageUrl && formData.image !== imageUrl) {
      setFormData((prev) => ({ ...prev, image: imageUrl }))
    }
  }, [imageUrl])

  return (



    <Fragment>
      <div className='mb-5 w-full flex justify-end'>
        <Button onClick={() => setOpenCreateProduct(true)}> Add product</Button>
      </div>
      <div className='grid gap-4 md:grid-cols-3 lg:grid-cols-4'>
        {productList && productList.length > 0 ?
          productList.map(productItem => <AdminProductTile handleDeleteProduct={handleDeleteProduct} key={productItem._id} setOpenCreateProduct={setOpenCreateProduct} setFormData={setFormData} setCurrentProductId={setCurrentProductId} product={productItem} />) : null}
      </div>
      <Sheet open={openCreateProduct} onOpenChange={() => {
        setOpenCreateProduct(false)
        setCurrentProductId(null)
        setFormData(initialData)
      }



      }>

        <SheetContent side='right' className=" overflow-auto">
          <SheetHeader>
            <SheetTitle>{currentProductId === null ? "Add new product" : "Edit Product"}</SheetTitle>
            <ImageUpload imageUploaded={imageUploaded} setImageUploaded={setImageUploaded} imageUrl={imageUrl} setImageUrl={setImageUrl}
              setImageLoadingState={setImageLoadingState} imageLoadingState={imageLoadingState}
              isEditMode={currentProductId !== null} />

          </SheetHeader>
          <div className='mx-8'>
            <CommonForm
              isButtonDisabled={!isFormValid()}
              formControls={productFormControls}
              formData={formData}
              setFormData={setFormData}
              onSubmit={onSubmit}
              buttonText={currentProductId !== null ? "Edit Product" : "Add Product "}
              errorMessage={errorMessage} />
          </div>

        </SheetContent>
      </Sheet>




    </Fragment>
  )
}

export default AdminProducts