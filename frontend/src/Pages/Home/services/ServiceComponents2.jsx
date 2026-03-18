/**
 * 
 * @param {icon:String,title:String,description:String} items
 * @returns 
 */

export default function ServiceComponents2({items}){




    return<>
    
    <div className="icon-box d-flex position-relative" data-aos="fade-up" data-aos-delay="100">
              <i className={items.icon}></i>
              <div>
                <h4><a href="" className="stretched-link">{items.title}</a></h4>
                <p>{items.description}</p>
              </div>
            </div>
    
    </>
    
    }