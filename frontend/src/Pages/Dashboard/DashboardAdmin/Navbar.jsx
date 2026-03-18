import { Link } from "react-router-dom"


export default  function NavbarAdmin(){



    return<>
	<div className="left-side-bar">
			<div className="brand-logo">
				<a href="index.html">
					<img src="vendors/images/deskapp-logo.svg" alt="" className="dark-logo" />
					<img
						src="vendors/images/deskapp-logo-white.svg"
						alt=""
						className="light-logo"
					/>
				</a>
				<div className="close-sidebar" data-toggle="left-sidebar-close">
					<i className="ion-close-round"></i>
				</div>
			</div>
			<div className="menu-block customscroll">
				<div className="sidebar-menu">
					<ul id="accordion-menu">
						
							<a href="javascript:;" className="dropdown-toggle">
								
								<span >Deconnecter</span>
							</a>

	
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-house"></span>
								<span > <Link to ='/'> Home</Link> </span>
							</a>

						</li>
					
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-table"></span	><span className="mtext"> <Link to ='Tclient'> clients</Link>  </span>
							</a>
						
						</li>
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-table"></span>
								<span className="mtext">  <Link to ='Ttechnicien'> Technicien</Link> </span>
							</a>
						
						</li>
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-table"></span>
								<span className="mtext">  <Link to ='Tproducts'>Products</Link> </span>
							</a>
						
						</li>
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-table"></span>
								<span className="mtext"> <Link to ='Tdomain'>Domain</Link>  </span>
							</a>
						
						</li>
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-table"></span>
								<span className="mtext">  <Link to ='Tproblem'> Problem</Link>  </span>
							</a>
						
						</li>
						<li className="dropdown">
							<a href="javascript:;" className="dropdown-toggle">
								<span className="micon bi bi-table"></span>
								<span className="mtext">   <Link to ='Trapport'> Rapport</Link></span>
							</a>
						
						</li>	
						
					</ul>
				</div>
			</div>
		</div>
		<div className="main-container">
		<div className="mb-3">
		<div className="container">		
  <label htmlFor="formGroupExampleInput" className="form-label">Rechercher</label>
  <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Search..."/>
</div>
</div>	
</div>	
	 
</>
}
