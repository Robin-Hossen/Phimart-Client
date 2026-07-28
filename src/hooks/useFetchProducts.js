import { useEffect,useState } from "react"
import apiClient from "../services/api-client";


const useFetchProduct=(currentPage,priceRange,selectedCategory,searchQuery,sortOrderByPrice) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(()=>{
        const fetchProducts = async () => {
        setLoading(true);
        const url=`/products/?category_id=${selectedCategory}&price__gt=${priceRange[0]}&price__lt=${priceRange[1]}&search=${searchQuery}&ordering=${sortOrderByPrice}&page=${currentPage}`;
        //const url=`/products/?price__gt=${priceRange[0]}&price__lt=${priceRange[1]}&page=${currentPage}&category_id=${selectedCategory}&search=${searchQuery}&ordering=${sortOrderByPrice}`;
        try {
            const response = await apiClient.get(url);
            const data = await response.data;
            
            setProducts(data.results);
            setTotalPages(Math.ceil(data.count /data.results.length));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    fetchProducts();
    },[currentPage,priceRange,selectedCategory,searchQuery,sortOrderByPrice]);

    return{products,loading,totalPages};
};

export default useFetchProduct;

