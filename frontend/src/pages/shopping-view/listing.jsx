import ProductFilter from '@/components/shopping-view/filter'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuRadioItem, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { sortOptions } from '@/config'
import { ArrowUpDown } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllFilterdProduct, fetchProductDetails } from "@/store/shop/product-slice"
import { addToCart, fetchCartItems } from '@/store/shop/cart-slice'
import ShoppingProductTile from '@/components/shopping-view/product-tile'
import { createSearchParams, useSearchParams } from 'react-router-dom'
import ProductDetailsDialog from '@/components/shopping-view/product-details'
import { toast } from "sonner"

function createSearchParamsHelper(filterParams) {
  const queryParams = []

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(',')
      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`)
    }
  }

  return queryParams.join("&")
}



function ShoppingListing() {

  const [filters, setFilters] = useState({})
  const [sort, setSort] = useState(null)
  const { productList, productDetails } = useSelector(state => state.shoppingProducts)
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const [searchParams, setSearchParams] = useSearchParams()
  const [productDialogOpen, setProductDialogOpen] = useState(false)

  // 🔽 Fonction : changement de tri (par prix, etc.)
  function hundleSortChange(value) {
    setSort(value);
  }

  // 🔽 Fonction : ajouter un produit au panier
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

  // 🔽 Fonction : afficher les détails du produit sélectionné
  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  // 🔽 Fonction : appliquer ou retirer un filtre de recherche
  function handleFilter(getSectionId, getCurrentOptions) {
    let copyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(copyFilters).indexOf(getSectionId);

    if (indexOfCurrentSection === -1) {
      copyFilters = {
        ...copyFilters,
        [getSectionId]: [getCurrentOptions]
      };
    } else {
      const indexOfOption = copyFilters[getSectionId].indexOf(getCurrentOptions);
      if (indexOfOption === -1) {
        copyFilters[getSectionId].push(getCurrentOptions);
      } else {
        copyFilters[getSectionId].splice(indexOfOption, 1);
      }
    }

    setFilters(copyFilters);
    sessionStorage.setItem('filters', JSON.stringify(copyFilters));
  }

  // 🔽 useEffect : récupérer les filtres sauvegardés et appliquer le tri par défaut
  useEffect(() => {
    setSort("price-lowtohight");
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, []);

  // 🔽 useEffect : construire l'URL avec les filtres pour les paramètres de recherche (barre d'URL)
  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const createQueryString = createSearchParamsHelper(filters);
      setSearchParams(new URLSearchParams(createQueryString));
    }
  }, []);

  // 🔽 useEffect : récupérer les produits filtrés à chaque changement de filtre ou de tri
  useEffect(() => {
    if (filters !== null && sort !== null) {
      dispatch(fetchAllFilterdProduct({ filterParams: filters, sortParams: sort }));
    }
  }, [dispatch, sort, filters]);

  // 🔽 useEffect : ouvrir la boîte de dialogue produit quand les détails sont chargés
  useEffect(() => {
    if (productDetails !== null) {
      setProductDialogOpen(true);
    }
  }, [productDetails]);




  return (


    <div className='grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 p-4 md:p-6'>
      <ProductFilter filters={filters} handleFilter={handleFilter} />
      <div className='w-full rounded-lg shadow-sm'>
        <div className='p-4 border-b flex items-center justify-between'>
          <h2 className='text-lg font-bold'>All products</h2>
          <div className='flex items-center gap-3'>
            <span className=''>{productList.length}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='outline' size='sm' className='flex items-center gap-2'>
                  <ArrowUpDown className='h-4 w-4' />
                  <span>sorted by</span>
                </Button>
              </DropdownMenuTrigger  >
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuRadioGroup value={sort} onValueChange={hundleSortChange} className=''>
                  {
                    sortOptions.map(option => <DropdownMenuRadioItem key={option.id} value={option.id}>
                      {option.label}
                    </DropdownMenuRadioItem>)
                  }
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

        </div>
        <div className='grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4  grid-col-1 md:grid-cols-3'>
          {productList && productList.length > 0 ? productList.map(productItem => <ShoppingProductTile handleAddToCard={handleAddToCard} handleGetProductDetails={handleGetProductDetails} key={productItem._id} product={productItem} />) : null}
        </div>
      </div>
      <ProductDetailsDialog open={productDialogOpen} setOpen={setProductDialogOpen} productDetails={productDetails} />
    </div>
  )
}

export default ShoppingListing