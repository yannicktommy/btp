import RecentprojectComponents from "../Home/recentProject/RecentprojectComponents.jsx"
import Tabsection1 from "./section1/Tabsection1.jsx"



function Blog(){

    return<>
    
    <main id="main">

   
    <div className="breadcrumbs d-flex align-items-center" style={{backgroundImage: 'url(src/assets/img/breadcrumbs-bg.jpg)'}}>
      <div className="container position-relative d-flex flex-column align-items-center" data-aos="fade">

        <h2>Blog</h2>
        <ol>
          <li><a href="index.html">Home</a></li>
          <li>Blog</li>
        </ol>

      </div>
    </div>
    <section id="blog" className="blog">
      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row gy-4 posts-list">

      {

Tabsection1.map((items,index)=><RecentprojectComponents key={index} items={items}/>)

      }
        </div>

        <div className="blog-pagination">
          <ul className="justify-content-center">
            <li><a href="#">1</a></li>
            <li className="active"><a href="#">2</a></li>
            <li><a href="#">3</a></li>
          </ul>
        </div>

      </div>
    </section>

  </main>

    
    </>
}

export default Blog