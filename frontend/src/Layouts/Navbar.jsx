
import { NavLink,Link } from "react-router-dom"
export default function Navbar(){

    return<>




 
  <header id="header" className="header d-flex align-items-center">
    <div className="container-fluid container-xl d-flex align-items-center justify-content-between">

      <a href="index.html" className="logo d-flex align-items-center">
      
        <h1>ACAMEE<span>.</span></h1>
      </a>

      
      <div>
			<ul id="topmenu">
				<li><NavLink  to='Home'>ACCUEIL</NavLink></li>
				<li><NavLink   to='About'>A PROPOS </NavLink></li>
				<li><NavLink  to="Services">SERVICES</NavLink></li>
				<li><NavLink  to="Project">PROJETS</NavLink></li>
				<li><NavLink  to="Contact">CONTACT</NavLink></li>		
				<li><NavLink  to="Boutique">BOUTIQUE</NavLink></li>	
				<li>  <NavLink to="Login">CONNEXION</NavLink></li>	
				
				
			
			</ul>
		</div>

    </div>
  </header>

 

  </>
    
}

 