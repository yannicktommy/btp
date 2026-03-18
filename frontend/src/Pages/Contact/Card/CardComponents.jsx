
/**
 * 
 * @param {icon:String,title:String,description:String,className:String} items
 * @returns 
 */

export default function CardComponents({items}){




    return<>
    
    <div className={items.className}>
        <div className="info-item  d-flex flex-column justify-content-center align-items-center">
          <i className={items.icon}></i>
          <h3>{items.title}</h3>
          <p>{items.description}</p>
        </div>
      </div>
    
    </>
    
    }