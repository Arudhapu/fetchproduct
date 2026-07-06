import Product from "./Product";
import { useFetchProduct } from "../hooks/useFetchProduct";

export default function ProductList() {
    const { product, loading, error } = useFetchProduct()


    if (error) {
            return (
        <p className="text-center text-red-600 text-lg font-semibold mt-10">
            {error}
        </p>
    )
    }

    return (

        <>
            {loading ? (
                <div className="w-screen h-screen flex flex-col items-center justify-center ">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-center font-medium">Loading...</p>

                </div>
            ) : (
                <div className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {product.map((item) => (
                            <Product key={item.id} data={item} />
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}