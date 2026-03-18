import Components from "../Component/Components.jsx";
import Home from "../Pages/Home/Home.jsx";
import About from "../Pages/About/About.jsx";
import Services from "../Pages/Services/Services.jsx";
import Projects from "../Pages/Projet/Projects.jsx";
import Blog from "../Pages/Blog/Blog.jsx";
import Dropdown from "../Pages/Dropdown/Dropdown.jsx";
import Contact from "../Pages/Contact/Contact.jsx";
import Shop from "../Pages/Boutique/Shop.jsx";
import Register from "../Pages/Register/Register.jsx";
import Login from "../Pages/Login/Login.jsx";
import DashboardLayout from "../Pages/Dashboard/DashboardLayout.jsx";
import Domain from "../Pages/Domain/Domain.jsx"
import Problem from "../Pages/Problem/Problem.jsx"

export const BigRoutes = [
    {
        
        path: 'Register',
        element: <Register/>, 
    
    },

        {
            path: 'Login',
            element: <Login/>
            
           },

{
    path: '',
    element:<Components/>,
    children : [

       {
        path: 'Home',
        element: <Home/>,
        children:[
           
               {
                path: 'Domain',
                element: <Domain/>
               },
        ]
       },
       {
        path: 'About',
        element: <About/>
       },
       {
        path: 'Services',
        element: <Services/>
       },
       {
        path: 'Services/:id',
        element: <Projects/>
       },
       {
        path: 'Project',
        element: <Projects/>
       },
       {
        path: 'Blog',
        element: <Blog/>
       },
       {
        path: 'Dropdown',
        element: <Dropdown/>
       },
       {
        path: 'Contact',
        element: <Contact/>
       },
       {
        path: 'Boutique',
        element: <Shop/>
       },
       
       {
        path: 'Dashboard',
        element: <DashboardLayout/>
       },
       {
        path: 'Problem',
        element: <Problem/>
       },
     

     

        
    ]
}


]