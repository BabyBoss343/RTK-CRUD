import { useGetAllProductsQuery, useDeleteProductByUUIDMutation } from "../service/ecommerce";

export default function DeleteProduct() {
    //  use hook from rtk query
    const { data, isLoading, error } = useGetAllProductsQuery();
    console.log(`==> data : `, data);
    console.log(isLoading);
    console.log(error);
    // rtk query delete product by uuid
    const [deleteProductByUUIDRTK] = useDeleteProductByUUIDMutation();
    // const dispatch = useDispatch();

    function handleDeleteProductByUUID(uuid) {
        deleteProductByUUIDRTK({
            uuid: uuid,
            accessToken: import.meta.env.VITE_ISHOP_ACESSTOKEN,
        });
    }

    return (
        <section className="grid grid-cols-4 gap-4">
            {data?.content.map(({ uuid, name, description, priceOut, thumbnail }) => (
                <ProductCartComponent
                    key={uuid}
                    name={name}
                    uuid={uuid}
                    description={description}
                    thumbnail={thumbnail}
                    priceOut={priceOut}
                    deleteProduct={() => handleDeleteProductByUUID(uuid)}
                //  addToCart={() => dispatch(addToCart({
                //   name,
                //   priceOut,
                //   description,
                //   thumbnail
                //  }))}
                />
            ))}
        </section>
    );
}