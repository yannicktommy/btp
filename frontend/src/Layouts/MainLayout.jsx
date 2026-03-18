import Navbar from "../Component/Navbar.jsx";
import Footer from "../Component/Footer.jsx";
import {Outlet} from "react-router-dom";

export function MainLayout() {
    return <>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </>
}