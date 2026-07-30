import React from 'react'
import { useDeleteProductByUUIDMutation, useGetAllProductQuery } from '../service/ecommerce';
import Row from './Row';

function Product() {

    const { data } = useGetAllProductQuery()
    const [deleteProductByUUID] = useDeleteProductByUUIDMutation()

    return (
        <div className='product-grid'>
            {data?.content.map((product, index) => (
                <Row key={index} value={product} deleteProductByUUID={deleteProductByUUID} />
            ))}
        </div>
    )
}

export default Product