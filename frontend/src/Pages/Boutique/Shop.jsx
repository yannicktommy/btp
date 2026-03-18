
import ServiceComponents from "../Home/services/ServiceComponents.jsx"
import ServiceComponents2 from "../Home/services/ServiceComponents2.jsx"
import Tabsection1 from "./section1/Tabsection1.jsx"
import Tabsection2 from "./section2/Tabsection2.jsx"
import SectionComponents2 from "./section2/SectionComponents2.jsx"
import Tabsection4 from "./section4/Tabsection4.jsx"
import Tabsection3 from "./section3/Tabsection3.jsx"
import TestimonialComponents from "../Home/testimonial/TestimonialComponents.jsx"
import Tabsection5 from "./section5/Tabsection5.jsx"
import ProductComponents from "./section1/ProductComponents.jsx"


function Shop(){

    return<>
    
    
   
   
 
   
    <section className="bg-light">
        <div className="container py-5">
            <div className="row text-center py-3">
                <div className="col-lg-6 m-auto">
                    <h1 className="h1">Featured Product</h1>
                    <p>
                        Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        Excepteur sint occaecat cupidatat non proident.
                    </p>
                </div>
            </div>
            <div className="row">
              {Tabsection1.map((items,index)=><ProductComponents key={index} items={items}/>)}
            </div>
        </div>
    </section>

 
   
    <script src="assets/js/jquery-1.11.0.min.js"></script>
    <script src="assets/js/jquery-migrate-1.2.1.min.js"></script>
    <script src="assets/js/bootstrap.bundle.min.js"></script>
    <script src="assets/js/templatemo.js"></script>
    <script src="assets/js/custom.js"></script>
   
    </>
}

export default Shop