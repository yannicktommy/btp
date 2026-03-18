import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"
export default function Navbar(){

    const {isAuth } = useSelector(state => state.userStore)
    return<>





        <header id="header" className="header d-flex align-items-center">
            <div className="container-fluid container-xl d-flex align-items-center justify-content-between">

                <a href="index.html" className="logo d-flex align-items-center">

                    <h1>ACAMEE<span>.</span></h1>
                </a>


                <div>
                    <ul id="topmenu">
                        <li><NavLink  to=''>ACCUEIL</NavLink></li>
                        <li><NavLink   to='about'>A PROPOS </NavLink></li>
                        <li><NavLink  to="services">SERVICES</NavLink></li>
                        <li><NavLink  to="projects">PROJETS</NavLink></li>
                        <li><NavLink  to="contact">CONTACT</NavLink></li>
                        <li><NavLink  to="shop">BOUTIQUE</NavLink></li>
                       {
                        !isAuth &&  <li>  <NavLink to="login">CONNEXION</NavLink></li>

                       }


                    </ul>
                </div>

            </div>
        </header>



    </>

}

