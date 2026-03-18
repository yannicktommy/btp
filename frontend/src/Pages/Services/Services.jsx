import ServiceComponents from "../Home/services/ServiceComponents.jsx"
import ServiceComponents2 from "../Home/services/ServiceComponents2.jsx"
import Tabsection1 from "./section1/Tabsection1.jsx"
import Tabsection2 from "./section2/Tabsection2.jsx"
import SectionComponents2 from "./section2/SectionComponents2.jsx"
import Tabsection4 from "./section4/Tabsection4.jsx"
import Tabsection3 from "./section3/Tabsection3.jsx"
import TestimonialComponents from "../Home/testimonial/TestimonialComponents.jsx"
import Tabsection5 from "./section5/Tabsection5.jsx"
import { Link } from "react-router-dom"


function Services(){

    return<>
    
    <main id="main">


<div className="breadcrumbs d-flex align-items-center" style={{backgroundImage: 'url(src/assets/img/breadcrumbs-bg.jpg)'}}>
  <div className="container position-relative d-flex flex-column align-items-center" data-aos="fade">

    <h2> Nos Services</h2>
   

  </div>
</div>
<section id="services" className="services section-bg">

         <div className="container-fluid">
            <div className="row">
               <div className="col-sm-12">
                  <h1 className="services_taital">Nos Services</h1>
                  <p className="services_text_1">ssages of Lorem Ipsum available, but the majority have suffered alteration</p>
               </div>
            </div>
            <div className="services_section_2">
               <div className="row">
              {Tabsection1.map((items,index)=><ServiceComponents key={index} items={items}/>)}
               </div>
            </div>
         </div>
   
</section>



</main>
    
    </>
}

export default Services