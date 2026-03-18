import Navbar from "../Layouts/Navbar.jsx"
import Footer from "../Layouts/Footer.jsx"
import { Outlet } from "react-router-dom"

function Components(){



    return<>
    
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
}

export default Components