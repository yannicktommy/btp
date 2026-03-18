import {Outlet} from "react-router-dom";
import NavbarAdmin from "./Navbar.jsx";
import FooterAdmin from "./Footer.jsx";

export function DashboradAdminLayouts() {
    return <>
        <NavbarAdmin></NavbarAdmin>
        <Outlet></Outlet>
        <FooterAdmin></FooterAdmin>
    </>
}