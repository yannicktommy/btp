/**
 * 
 * @param {chemin:String,title:String,description:String} items
 * @returns 
 */



export default function ContructionComponents({items}){



    return<>
    
    <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <div className="card-item">
              <div className="row">
                <div className="col-xl-5">
                  <div className="card-bg" style={{backgroundImage:items.chemin}}></div>
                </div>
                <div className="col-xl-7 d-flex align-items-center">
                  <div className="card-body">
                    <h4 className="card-title">{items.title}</h4>
                    <p>{items.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
    
    </>
}