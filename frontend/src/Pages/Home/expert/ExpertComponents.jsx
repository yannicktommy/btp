/**
 * 
 * @param {img:String,name:String,profession:String} items
 * @returns 
 */

export default function ExpertComponents({items}){




    return<>
     <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
            <div className="team-item position-relative">
              <img className="img-fluid" src={items.img} alt="" />
              <div className="team-text bg-white p-4">
                <h5>{items.name}</h5>
                <span>{items.profession}</span>
                <div className="stars">
                    <i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i
                      className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i>
                  </div>

              </div>
            </div>
          </div>
    </>
    
    }