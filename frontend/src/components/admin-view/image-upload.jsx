import { Label } from '@radix-ui/react-label'
import { useEffect, useRef, useState } from 'react'
import { Input } from '../ui/input'
import { FileIcon, UploadCloudIcon, XIcon } from 'lucide-react'
import { Button } from '../ui/button'
import axios from 'axios'
import { Skeleton } from '../ui/skeleton'

function ImageUpload({
  imageUploaded,
  isEditMode, 
  setImageUploaded,
  imageUrl,
  setImageUrl,
  imageLoadingState,
  setImageLoadingState
}) {
  const inputRef = useRef(null)
  const [previewUrl, setPreviewUrl] = useState("")

  // Upload automatiquement l'image dès qu'une est sélectionnée
  useEffect(() => {
    if (imageUploaded) {
      uploadImageToCloudinary()
    }
  }, [imageUploaded])

  function handleChangeImage(event) {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setImageUploaded(selectedFile)
      setPreviewUrl(URL.createObjectURL(selectedFile))
    }
  }

  function handleDragOver(event) {
    event.preventDefault()
  }

  function handleDropImage(event) {
    event.preventDefault()
    const droppedFile = event.dataTransfer.files?.[0]
    if (droppedFile) {
      setImageUploaded(droppedFile)
      setPreviewUrl(URL.createObjectURL(droppedFile))
    }
  }

  function handleRemoveImage() {
    setImageUploaded(null)
    setPreviewUrl("")
    setImageUrl("")
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  async function uploadImageToCloudinary() {
    if (!imageUploaded) return
    setImageLoadingState(true)
    const data = new FormData()
    data.append("my_file", imageUploaded)

    try {
      const response = await axios.post("http://localhost:3001/api/admin/products/upload-image", data)
      if (response.data.success) {
        setImageUrl(response.data.url)
        console.log(" Image uploaded:", response.data.url)
      } else {
        console.error(" Erreur Cloudinary:", response.data.message)
      }
    } catch (error) {
      console.error(" Upload failed:", error.message)
    } finally {
      setImageLoadingState(false)
    }
  }

  return (
    <div className='flex flex-col gap-4 mx-3 mt-3'>
      <div className='font-medium text-base block mb-2'>
        <Label>Upload image</Label>
      </div>

      <div
        onDragOver={handleDragOver}
        onDrop={handleDropImage}
        className='border-2 border-dashed rounded-lg p-4'
      >
        <Input
          id="image-upload"
          type="file"
          accept='image/*'
          className="cursor-pointer hidden"
          disabled={isEditMode}
          ref={inputRef}
          onChange={handleChangeImage}
        />

        {!imageUploaded ? (
          <Label
            htmlFor='image-upload'
            className={`${isEditMode ? 'cursor-not-allowed' : ''} flex flex-col items-center justify-center gap-3 h-34`}
          >
            <UploadCloudIcon size={30} />
            <span>{isEditMode ? "Image non modifiable en mode édition" : "Drag & Drop or click to upload"}</span>
          </Label>
        ) : (
          imageLoadingState ? (
            <Skeleton className="h-10 bg-gray-100" />
          ) : (
            <div className='flex justify-between items-center mb-4'>
              <div className='flex items-center gap-4 text-lg'>
                <FileIcon className='h-8 w-8' />
                <p className='text-sm font-medium'>{imageUploaded.name}</p>
              </div>
              <div>
                <Button variant='ghost' size="icon" onClick={handleRemoveImage}>
                  <XIcon />
                </Button>
              </div>
            </div>
          )
        )}

        {/* Prévisualisation image uploadée */}
        {previewUrl && (
          <div className='mt-2'>
            <img
              src={previewUrl}
              alt='preview'
              className='w-full max-h-64 object-cover rounded-md'
            />
          </div>
        )}

        {/* Image existante en mode édition si pas de preview */}
        {!previewUrl && imageUrl && isEditMode && (
          <div className='mt-2'>
            <p className="text-sm text-muted-foreground mb-1">Image actuelle :</p>
            <img
              src={imageUrl}
              alt='current'
              className='w-full max-h-64 object-cover rounded-md'
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageUpload
