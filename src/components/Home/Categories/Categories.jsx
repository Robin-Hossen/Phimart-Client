import { useEffect, useState } from "react";
import apiClient from "../../../services/api-client";
import CategoryItem from "../Categories/CategoriesItem";

const Categories = () => {

    const [categories, setCategories] = useState([]);
    useEffect(() => {
        apiClient.get('/categories')
            .then(response => 
                setCategories(response.data));
        
        },[]);    
        
            


    return (
        <section className="py-16  px-4 max-w-7xl mx-auto">
            {/* category Heading */}
            <div className=" flex justify-between items-center px-4 md:px-8 mb-8">
                <h2 className="text-3xl md:text-4xl font-bold ">Browse Categories</h2>
                <a href="#" className="text-blue-500 hover:underline">
                    View All
                </a>
            </div>
            {/* category grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((category,index) => (
                    /* Render each category */
                    <CategoryItem key={category.id} index={index} category={category} />
                ))}
            </div>
        </section>
    );
};

export default Categories;
