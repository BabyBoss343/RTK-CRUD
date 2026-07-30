import { configureStore } from '@reduxjs/toolkit'
import { productService } from '../service/productService'
import { brandService } from '../service/brandService'
import { ecommerceApi } from '../service/ecommerce'
export const store = configureStore({
  reducer: {
    [productService.reducerPath]: productService.reducer,
    [brandService.reducerPath]: brandService.reducer,
    [ecommerceApi.reducerPath]: ecommerceApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productService.middleware, brandService.middleware, ecommerceApi.middleware),
}) 