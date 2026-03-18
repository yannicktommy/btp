/**
 * 
 * @param {img:String,name:String,profession:String,description:String} items
 * @returns 
 */

export default function TestimonialComponents({items}){




    return<>
    
    <div className="swiper-slide">
              <div className="testimonial-wrap">
                <div className="testimonial-item">
                  <img src={items.img} className="testimonial-img" alt=""/>
                  <h3>{items.name}</h3>
                  <h4>{items.profession}</h4>
                  <div className="stars">
                    <i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i
                      className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i>
                  </div>
                  <p>
                    <i className="bi bi-quote quote-icon-left"></i>
                  {items.description}
                    <i className="bi bi-quote quote-icon-right"></i>
                  </p>
                </div>
              </div>
            </div>

    
    </>
    
    }