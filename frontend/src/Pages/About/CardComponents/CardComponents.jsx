/**
 *
 * 
 *  @param {icon:String,title:String} items
 * @returns 
 */

export default function CardComponents({items}){
  
return<>

  <div className="col-lg-3 col-md-6">
        <div className="stats-item d-flex align-items-center w-100 h-100">
          <i className={items.icon}></i>
          <div>
            <span data-purecounter-start="0" data-purecounter-end="232" data-purecounter-duration="1"
              className="purecounter"></span>
            <p>{items.title}</p>
          </div>
        </div>
      </div>

</>

}