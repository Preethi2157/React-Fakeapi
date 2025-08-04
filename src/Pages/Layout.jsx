
import { Outlet, Link } from "react-router-dom";

function Layout() {
    return (
        <>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    {/* <li><Link to="/calculator">Calculator</Link></li>
                    <li><Link to="/blogs">Blogs</Link></li>
                    <li><Link to="/contact">Contact</Link></li> */}
                    <li><Link to="/productList">Product list</Link> </li>
                    {/* <li><Link to="/formValid">FormValid</Link></li> */}
                   
                    
                </ul>
            </nav>
            <Outlet />
        </>
    )
}

export default Layout