/**
 * 
 * @param {img:String,type:String,description:String} items
 * @returns 
 */

export default function ServiceComponents({items}){




return<>

<div className="col-lg-3 col-sm-6">
            <div className="box_main active">
               <div className="service_img"><img src={items.img}/></div>
               <h4 className="development_text">{items.type}</h4>
               <p className="services_text">{items.description}</p>
               <div className="readmore_bt"><a href="#">Read More</a></div>
            </div>
         </div>
</>

}