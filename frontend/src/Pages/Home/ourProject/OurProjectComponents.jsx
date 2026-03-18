/**
 * 
 * @param {img:String,title:String,description:String,icon1:String,icon2:String} items
 * @returns 
 */

export default function OurProjectComponents({items}){




    return<>
    
    <div className="col-lg-4 col-md-6 portfolio-item filter-remodeling">
              <div className="portfolio-content h-100">
                <img src={items.img} className="img-fluid" alt=""/>
                <div className="portfolio-info">
                  <h4>{items.title}</h4>
                  <p>{items.description}</p>
                  <a href="src/assets/img/projects/remodeling-1.jpg" title="Remodeling 1"
                    data-gallery="portfolio-gallery-remodeling" className="glightbox preview-link"><i
                      className={items.icon1}></i></a>
                  <a href="project-details.html" title="More Details" className="details-link"><i
                      className={items.icon2}></i></a>
                </div>
              </div>
            </div>
    
    </>
    
    }