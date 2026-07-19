import AddToCartButton from "../components/ProductDetails/AddToCartButton";


const ProductDetail = () => {
    return (
        <div className="w-3/4 mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* pore kaj hobe */}
            <div className="mt-auto">
                <AddToCartButton product={product}/>
            </div>
        </div>
        </div>
    );
};

export default ProductDetail;