
import Tabitemsbefore1 from "./beforeOurTeam/Tabitemsbefore1.jsx"
import Tabitemsbefore2 from "./beforeOurTeam/Tabitemsbefore2.jsx"

import TabitemsOurTeam from "./OurTeam/TabitemsOurTeam.jsx"

import ServiceComponents2 from "../Home/services/ServiceComponents2.jsx"
import ExpertComponents from "../Home/expert/ExpertComponents.jsx"



function About(){

    return<>
    
    <main id="main">


<div className="breadcrumbs d-flex align-items-center" style={{backgroundImage: 'url(src/assets/img/breadcrumbs-bg.jpg)'}}>
  <div className="container position-relative d-flex flex-column align-items-center" data-aos="fade">

    <h2>A PROPOS</h2>
   

  </div>
</div>


<section id="about" className="about">
  <div className="container" data-aos="fade-up">

    <div className="row position-relative">

      <div className="col-lg-7 about-img" style={{backgroundImage: 'url(src/assets/img/noir/noir-26.jpg)'}}></div>

      <div className="col-lg-7">
        <h2>Consequatur eius et magnam</h2>
        <div className="our-story">
          <h4>Est 1988</h4>
          <h3>Our Story</h3>
          <p>Inventore aliquam beatae at et id alias. Ipsa dolores amet consequuntur minima quia maxime autem.
            Quidem id sed ratione. Tenetur provident autem in reiciendis rerum at dolor. Aliquam consectetur
            laudantium temporibus dicta minus dolor.</p>
          <ul>
            <li><i className="bi bi-check-circle"></i> <span>Ullamco laboris nisi ut aliquip ex ea commo</span></li>
            <li><i className="bi bi-check-circle"></i> <span>Duis aute irure dolor in reprehenderit in</span></li>
            <li><i className="bi bi-check-circle"></i> <span>Ullamco laboris nisi ut aliquip ex ea</span></li>
          </ul>
          <p>Vitae autem velit excepturi fugit. Animi ad non. Eligendi et non nesciunt suscipit repellendus porro in
            quo eveniet. Molestias in maxime doloremque.</p>

          <div className="watch-video d-flex align-items-center position-relative">
            <i className="bi bi-play-circle"></i>
            <a href="https://www.youtube.com/watch?v=LXb3EKWsInQ" className="glightbox stretched-link">Watch Video</a>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>





<section id="alt-services" className="alt-services">
  <div className="container" data-aos="fade-up">

    <div className="row justify-content-around gy-4">
      <div className="col-lg-6 img-bg"  style={{backgroundImage: 'url(src/assets/img/noir/noir-20.jpeg)'}}  data-aos="zoom-in"
        data-aos-delay="100"></div>

      <div className="col-lg-5 d-flex flex-column justify-content-center">
        <h3>Enim quis est voluptatibus aliquid consequatur fugiat</h3>
        <p>Esse voluptas cumque vel exercitationem. Reiciendis est hic accusamus. Non ipsam et sed minima temporibus
          laudantium. Soluta voluptate sed facere corporis dolores excepturi</p>
{


Tabitemsbefore1.map((items,index)=><ServiceComponents2 key={index}  items={items}/>)

}
      </div>
    </div>

  </div>
</section>
<section id="alt-services-2" className="alt-services section-bg">
  <div className="container" data-aos="fade-up">

    <div className="row justify-content-around gy-4">
      <div className="col-lg-5 d-flex flex-column justify-content-center">
        <h3>Non quasi officia eum nobis et rerum epudiandae rem voluptatem</h3>
        <p>Maxime quia dolorum alias perspiciatis. Earum voluptatem sint at non. Ducimus maxime minima iste magni
          sit praesentium assumenda minus. Amet rerum saepe tempora vero.</p>
{

Tabitemsbefore2.map((items,index)=><ServiceComponents2 key={index} items={items}/>)

}
      </div>

      <div className="col-lg-6 img-bg" style={{backgroundImage: 'url(src/assets/img/noir/noir-18.jpg)'}} data-aos="zoom-in"
        data-aos-delay="100"></div>
    </div>

  </div>
</section>
<section id="team" className="team">
  <div className="container" data-aos="fade-up">

    <div className="section-header">
      <h2>Our Team</h2>
      <p>Aperiam dolorum et et wuia molestias qui eveniet numquam nihil porro incidunt dolores placeat sunt id nobis
        omnis tiledo stran delop</p>
    </div>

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
       
{TabitemsOurTeam.map((items,index)=><ExpertComponents key={index} items={items}/>)}
      
     
        </div>
      </div>
    </div>
  </div>
</section>



</main>
    </>
}

export default About