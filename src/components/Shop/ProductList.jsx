import ProductItem from "../Products/ProductItem";


const ProductList = ({ products, loading }) => {
    if (loading)
        return(
                <div className="flex justify-center items-center py-10 min-h-screen">
                    <span className="loading loading-spinner text-secondary loading-xl text-center "></span>
                </div>
            );
    return (
       <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
            {products.map((product)=>(
                <ProductItem key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList;