import { Link, NavLink } from "react-router";


const Navbar = () => {
    return (
        <div>
            {/* <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link> */}
            <NavLink to="/" style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}>Home</NavLink>
            <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}><button class="btn btn-primary">About</button></NavLink>
            <NavLink to="/products" style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}>Products</NavLink>
        </div>
    );
};

export default Navbar;