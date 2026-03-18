/**
 * 
 * @param {title:String,description:String ,p1:String,p2:String,p3:String,} items
 * @returns 
 */

export default function SectionComponents2({items}){




    return<>
    
    <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="100">
        <h3>{items.title}</h3>
        <p>{items.description}</p>
        <ul className="list-unstyled">
          <li><i className="bi bi-check2"></i> <span>{items.p1}</span></li>
          <li><i className="bi bi-check2"></i> <span>{items.p2}</span></li>
          <li><i className="bi bi-check2"></i> <span>{items.p3}</span></li>
        </ul>
      </div>
    
    </>
    
    }