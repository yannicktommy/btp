import InputComponents from "./formComponents/inputComponents.jsx"
import TabitemsInput from "./formComponents/tabItemsInputs.jsx"
import TextAreaComponents from "./formComponents/textAreComponents.jsx"
import BottonComponents from  "./formComponents/bottonComponents.jsx"
import TabitemsConstruction from "./construction/TabitemsContruction.jsx"
import ContructionComponents from "./construction/ContructionComponents.jsx"
import ServiceComponents from "./services/ServiceComponents.jsx"
import TabitemsService from "./services/TabitemService.jsx"
import TabitemsService2 from "./services/TabitemService2.jsx"
import ServiceComponents2 from "./services/ServiceComponents2.jsx"
import Tabitemsproject from "./ourProject/Tabitemsproject.jsx"
import OurProjectComponents from "./ourProject/OurProjectComponents.jsx"
import TabitemsTestimonial from "./testimonial/TabitemsTestimonial.jsx"
import TestimonialComponents from "./testimonial/TestimonialComponents.jsx"
import TabitemsRecent from "./recentProject/TabitemsRecents.jsx"
import RecentprojectComponents from "./recentProject/RecentprojectComponents.jsx"
import { Link, NavLink, Outlet } from "react-router-dom"
import TabitemsExpert from "./expert/TabitemsExpert.jsx"
import ExpertComponents from "./expert/ExpertComponents.jsx"
import { useSelector } from "react-redux"
  

export default function Home(){
  
  const {isAuth} = useSelector(state => state.userStore)
  
    return<>
   
    
    <section id="hero" className="hero">

    <div className="info d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 text-center">
            <h2 data-aos="fade-down">Bienvenue Chez <span>Acamee</span></h2>
            <p data-aos="fade-up">Nous  exercons dans le  secteur  de l'electricite , plomberie ,maçonnerie et bien d'autre. les services que nous proposons sont  , installation ,  reparation et maintenance.
              nous faisons aussi dans  la vente de produits de 
              qualiter. notre devise est satisfait ou rembourser.</p>
            {
              !isAuth && <a data-aos="fade-up" data-aos-delay="200" className="btn-get-started">	<li><Link  to='/register'> S'inscrire</Link></li></a>
            }
          </div>
        </div>
      </div>
    </div>

    <div id="hero-carousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
      <div className="carousel-item active" style={{backgroundImage:"url(src/assets/img/noir/noir-13.jpg)"}}></div>
      <div className="carousel-item active" style={{backgroundImage:"url(src/assets/img/hero-carousel/hero-carousel-1.jpg)"}}></div>
      <div className="carousel-item active" style={{backgroundImage:"url(src/assets/img/projects/construction-2.jpg)"}}></div>
      <div className="carousel-item active" style={{backgroundImage:"url(src/assets/img/noir/noir-14.jpg)"}}></div>
      <div className="carousel-item active" style={{backgroundImage:"url(src/assets/img/noir/noir-14.jpg)"}}></div>
   
      
     

    </div>

  </section>

  <main id="main">

   
    <section id="get-started" className="get-started section-bg">
    

    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <div
              className="position-relative overflow-hidden ps-5 pt-5 h-100"
              style={{minHeight: '400px'}}
            >
              <img
                className="position-absolute w-100 h-100"
                src="src/assets/img/noir/noir-2.jpg"
                alt=""
                style={{objectFit: 'cover'}}
              />
              <div
                className="position-absolute top-0 start-0 bg-white pe-3 pb-3"
                style={{width: '200px', height: '200px'}}
              >
                <div
                  className="d-flex flex-column justify-content-center text-center bg-primary h-100 p-3"
                >
                  <h1 className="text-white">25</h1>
                  <h2 className="text-white">Years</h2>
                  <h5 className="text-white mb-0">Experience</h5>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="h-100">
              <div className="border-start border-5 border-primary ps-4 mb-5">
                <h6 className="text-body text-uppercase mb-2">About Us</h6>
                <h1 className="display-6 mb-0">
                  Unique Solutions For Residentials & Industries!
                </h1>
              </div>
              <p>
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit,
                sed stet lorem sit clita duo justo magna dolore erat amet
              </p>
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit,
                sed stet lorem sit clita duo justo magna dolore erat amet
              </p>
              <div className="border-top mt-4 pt-4">
                <div className="row g-4">
                  <div className="col-sm-4 d-flex wow fadeIn" data-wow-delay="0.1s">
                    <i
                      className="fa fa-check fa-2x text-primary flex-shrink-0 me-3"
                    ></i>
                    <h6 className="mb-0">Ontime at services</h6>
                  </div>
                  <div className="col-sm-4 d-flex wow fadeIn" data-wow-delay="0.3s">
                    <i
                      className="fa fa-check fa-2x text-primary flex-shrink-0 me-3"
                    ></i>
                    <h6 className="mb-0">24/7 hours services</h6>
                  </div>
                  <div className="col-sm-4 d-flex wow fadeIn" data-wow-delay="0.5s">
                    <i
                      className="fa fa-check fa-2x text-primary flex-shrink-0 me-3"
                    ></i>
                    <h6 className="mb-0">Verified professionals</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   
  
<section>

<Outlet/>
</section>
      
    </section>

    
    <section id="constructions" className="constructions">
      <div className="container" data-aos="fade-up">

        <div className="section-header">
          <h2>Constructions</h2>
          <p>Nulla dolorum nulla nesciunt rerum facere sed ut inventore quam porro nihil id ratione ea sunt quis dolorem
            dolore earum</p>
        </div>

        <div className="row gy-4">

        {
TabitemsConstruction.map((items,index)=><ContructionComponents key={index} items={items}/>)

        }

      </div>
      </div>
    </section>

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
       
      {TabitemsService.map((items,index)=><ServiceComponents key={index} items={items}/>)}
      </div>
   </div>
</div>





</section>

   
    <section id="alt-services" className="alt-services">
      <div className="container" data-aos="fade-up">

        <div className="row justify-content-around gy-4">
          <div className="col-lg-6 img-bg" style={{backgroundImage:"url(src/assets/img/noir/noir-10.jpg)"}} data-aos="zoom-in"
            data-aos-delay="100"></div>

          <div className="col-lg-5 d-flex flex-column justify-content-center">
            <h3>Enim quis est voluptatibus aliquid consequatur fugiat</h3>
            <p>Esse voluptas cumque vel exercitationem. Reiciendis est hic accusamus. Non ipsam et sed minima temporibus
              laudantium. Soluta voluptate sed facere corporis dolores excepturi</p>

        

      {
TabitemsService2.map((items,index)=><ServiceComponents2 key={index} items={items}/>)
      }



          </div>
        </div>

      </div>
    </section>

   
 

    <section id="projects" className="projects">
      <div className="container" data-aos="fade-up">

        <div className="section-header">
          <h2>ABOUT</h2>
          <p>Consequatur libero assumenda est voluptatem est quidem illum et officia imilique qui vel architecto
            accusamus fugit aut qui distinctio</p>
        </div>

        <div className="portfolio-isotope" data-portfolio-filter="*" data-portfolio-layout="masonry"
          data-portfolio-sort="original-order">

          <div className="about_section layout_padding">
         <div className="container">
            <div className="row">
               <div className="col-md-6">
                  <h1 className="about_taital">About Us</h1>
                  <p className="about_text">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All </p>
                  <div className="read_bt_1"><a href="#">Read More</a></div>
               </div>
               <div className="col-md-6">
                  <div className="about_img">
                     <div className="video_bt">
                        <div className="play_icon"><img src="src/assets/assetsbuilder_max/images/play-icon.png"/></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

        </div>

      </div>
    </section>


    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-end mb-5">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <div className="border-start border-5 border-primary ps-4">
              <h6 className="text-body text-uppercase mb-2">Our Team</h6>
              <h1 className="display-6 mb-0">Our Expert Worker</h1>
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <p className="mb-0">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
              diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet
              lorem sit clita duo justo magna dolore erat amet
            </p>
          </div>
        </div>
        <div className="row g-4">
        
      {TabitemsExpert.map((items,index)=><ExpertComponents key={index} items={items}/>)}
        </div>
      </div>
    </div>
   
    <section id="testimonials" className="testimonials section-bg">
      <div className="container" data-aos="fade-up">

        <div className="section-header">
          <h2>Testimonials</h2>
          <p>Quam sed id excepturi ccusantium dolorem ut quis dolores nisi llum nostrum enim velit qui ut et autem uia
            reprehenderit sunt deleniti</p>
        </div>

        <div className="slides-2 swiper">
          <div className="swiper-wrapper">

          <div className="container" data-aos="fade-up">      
          <div className="container" data-aos="fade-up">      
          <div className="container" data-aos="fade-up">      
          
{

TabitemsTestimonial.map((items,index)=><TestimonialComponents key={index} items={items}/>)

}
         
</div>
</div>
</div>

          </div>
          <div className="swiper-pagination"></div>
        </div>

      </div>
    </section>


  


  </main>
    
    </>
}

