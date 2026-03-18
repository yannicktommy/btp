/**
 * 
 * @param {img:String,month:String, description:String, profession:String, name:String,readMore:String} items
 * @returns 
 */

export default function RecentprojectComponents({items}){




    return<>
    
    <div className="col-xl-4 col-md-6">
          <div className="post-item position-relative h-100" data-aos="fade-up" data-aos-delay="300">

            <div className="post-img position-relative overflow-hidden">
              <img src={items.img} className="img-fluid" alt=""/>
              <span className="post-date">{items.month}</span>
            </div>

            <div className="post-content d-flex flex-column">

              <h3 className="post-title">{items.description}</h3>

              <div className="meta d-flex align-items-center">
                <div className="d-flex align-items-center">
                  <i className="bi bi-person"></i> <span className="ps-2">{items.name}</span>
                </div>
                <span className="px-3 text-black-50">/</span>
                <div className="d-flex align-items-center">
                  <i className="bi bi-folder2"></i> <span className="ps-2">{items.profession}</span>
                </div>
              </div>

              <hr/>

              <a href="blog-details.html" className="readmore stretched-link"><span>{items.readMore}</span><i
                  className="bi bi-arrow-right"></i></a>

            </div>

          </div>
        </div>
    </>
    
    }