import Register from "../Pages/Register/Register.jsx";
import Login from "../Pages/Login/Login.jsx";
import {MainLayout} from "../Layouts/MainLayout.jsx";
import Home from "../Pages/Home/Home.jsx";
import About from "../Pages/About/About.jsx";
import Services from "../Pages/Services/Services.jsx";
import Projects from "../Pages/Projet/Projects.jsx";
import Blog from "../Pages/Blog/Blog.jsx";
import Contact from "../Pages/Contact/Contact.jsx";
import Shop from "../Pages/Boutique/Shop.jsx";
import Problem from "../Pages/Problem/Problem.jsx";
import PublicRoute from "../Component/Auth/PublicRoute.jsx";
import CodeLogin from "../Pages/CodeLogin/CodeLogin.jsx";
import DashboardLayout from "../Pages/Dashboard/DashboardLayout.jsx";
import { DashboradAdminLayouts } from "../Pages/Dashboard/DashboardAdmin/MainLayout.jsx";
import TableTechnician from "../Pages/Dashboard/DashboardAdmin/TableTechnician.jsx";
import TableDevis from "../Pages/Dashboard/DashboardAdmin/TableDevis.jsx"; 
import TableClient from "../Pages/Dashboard/DashboardAdmin/TableClient.jsx"; 
import TableProduct from "../Pages/Dashboard/DashboardAdmin/TableProducts.jsx"; 
import TableDomain from "../Pages/Dashboard/DashboardAdmin/TableDomain.jsx"; 
import TableProblem from "../Pages/Dashboard/DashboardAdmin/TableProblem.jsx";
import ValidateCodeRoute from "../Component/Auth/ValidateCodeRoute.jsx";

const appRoute = [
    {
        path: '/register',
        element: <PublicRoute>
            <Register></Register>
        </PublicRoute>
    },
    {
        path: '/login',
        element: <PublicRoute>
            <Login></Login>
        </PublicRoute>
    },
    {
        path: '/code',
        element: <ValidateCodeRoute>
            <CodeLogin/>
        </ValidateCodeRoute>
    },

     {
            path: 'Dashboard',
            element: <DashboardLayout/>
           },

    {
        path: '/',
        element: <MainLayout></MainLayout>,
        children: [
            {
                path: '',
                element: <Home></Home>
            },
            {
                path: 'about',
                element: <About></About>
            },
            {
                path: 'services',
                element: <Services></Services>
            },
            {
                path: 'projects',
                element: <Projects></Projects>
            },
            {
                path: 'blog',
                element: <Blog></Blog>
            },
            {
                path: 'contact',
                element: <Contact></Contact>
            },
            {
                path: 'shop',
                element: <Shop></Shop>
            },
            {
                path: 'problem',
                element: <Problem></Problem>
            }
        ]
    },







    {
        path: '/admin',
        element: <DashboradAdminLayouts></DashboradAdminLayouts>,
        children: [
            {
                path: 'Tclient',
                element: <TableClient></TableClient>
            },
            {
                path: 'Ttechnicien',
                element: <TableTechnician></TableTechnician>
            },
            {
                path: 'Tproducts',
                element: <TableProduct></TableProduct>
            },
            {
                path: 'Tdomain',
                element: <TableDomain></TableDomain>
            },
            {
                path: 'Tproblem',
                element: <TableProblem></TableProblem>
            },
            {
                path: 'Trapport',
                element: <TableDevis></TableDevis>
            },
           
        ]
    }
]

export default appRoute