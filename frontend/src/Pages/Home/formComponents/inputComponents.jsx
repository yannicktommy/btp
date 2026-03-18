/**
 * 
 * @param {type:String,name:Stirng,placeholder:Stirng}items 
 * 
 * 
 * 
 * 
 * @returns 
 */

export default function InputComponents({items}){

    return<>

    <div className="col-md-12">
                  <input type={items.type} name={items.name} className="form-control" placeholder={items.placeholder} required/>
                </div>
    
    </>
}