import {Route, Routes } from "react-router";
import Home from "../pages/Home/Home";
import About from "../pages/About";
import Product from "../pages/Products/Product";
import MainLayout from "../layouts/MainLayout";


const AppRoutes = () => {
    return (
        <Routes >
            {/* <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} /> */}
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Product />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;