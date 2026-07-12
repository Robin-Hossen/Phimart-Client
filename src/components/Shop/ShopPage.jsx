import { useState,useEffect } from "react";
import apiClient from "../../services/api-client";

import ProductList from "./ProductList";
import Pagination from "./Pagination";


const ShopPage = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    
    
    useEffect(() => {
        fetchProducts();
    
    },[currentPage]);

    // const fetchProducts=()=>{
    //     setLoading(true);
    //     apiClient.get(`/products/?page=${currentPage}`)
    //     .then((response)=>{
    //         console.log(response.data);
    //         setProducts(response.data.results); 
    //         setTotalPages(Math.ceil(response.data.count / response.data.results.length));
    //     })
    //     .catch((error)=>console.log(error))
    //     .finally(() => setLoading(false));

    // };

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get(`/products/?page=${currentPage}`);
            const data = await response.data;
            
            setProducts(data.results);
            setTotalPages(Math.ceil(data.count /data.results.length));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <ProductList products={products} loading={loading} />
            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
        </div>
    );
};

export default ShopPage;


