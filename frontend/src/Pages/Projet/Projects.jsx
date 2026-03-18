import OurProjectComponents from "../Home/ourProject/OurProjectComponents.jsx"
import Tabsection1 from "./section1/Tabsection1.jsx"




function Projects(){

    return<>
    
    <main id="main">


<div className="breadcrumbs d-flex align-items-center" style={{backgroundImage: 'url(src/assets/img/breadcrumbs-bg.jpg)'}}>
  <div className="container position-relative d-flex flex-column align-items-center" data-aos="fade">

    <h2>Projects</h2>
    <ol>
      <li><a href="index.html">Home</a></li>
      <li>Projects</li>
    </ol>

  </div>
</div>
<section id="projects" className="projects">
  <div className="container" data-aos="fade-up">

    <div className="portfolio-isotope" data-portfolio-filter="*" data-portfolio-layout="masonry"
      data-portfolio-sort="original-order">

    
      <div className="row gy-4 portfolio-container" data-aos="fade-up" data-aos-delay="200">

     {

Tabsection1.map((items,index)=><OurProjectComponents key={index} items={items}/>)

     }

      </div>

    </div>

  </div>
</section>

</main>
    
    </>
}

export default Projects