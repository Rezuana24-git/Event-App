import { NavLink } from "react-router";

function Navbar (){
    return(
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/createEvent">Create</NavLink>
            <NavLink to="/about">About</NavLink>
        </nav>
    )
}
export default Navbar;