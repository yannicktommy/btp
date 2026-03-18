/**
 *
 * 
 *  @param {img:String,name:String,specialty:String,description:String} items
 * @returns 
 */

export default function OurTeamComponents({items}){




    return<>
    
    
    <div className="col-lg-4 col-md-6 member" data-aos="fade-up" data-aos-delay="100">
        <div className="member-img">
          <img src={items.img} className="img-fluid" alt=""/>
          <div className="social">
            <a href="#"><i className="bi bi-twitter"></i></a>
            <a href="#"><i className="bi bi-facebook"></i></a>
            <a href="#"><i className="bi bi-instagram"></i></a>
            <a href="#"><i className="bi bi-linkedin"></i></a>
          </div>
        </div>
        <div className="member-info text-center">
          <h4>{items.name}</h4>
          <span>{items.speciality}</span>
          <p> {items.description}</p>
        </div>
      </div>
    
    </>
    
    }