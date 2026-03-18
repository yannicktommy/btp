/**
 *
 * 
 *  @param {i:String,title:String} items
 * @returns 
 */

export default function ProductComponents({items}){
  
    return<>
    
    <div className="col-12 col-md-4 mb-4">
                    <div className="card h-100">
                        <a href="shop-single.html">
                            <img src={items.img} className="card-img-top" alt="..."/>
                        </a>
                        <div className="card-body">
                            <ul className="list-unstyled d-flex justify-content-between">
                                <li>
                                    <i className="text-warning fa fa-star"></i>
                                    <i className="text-warning fa fa-star"></i>
                                    <i className="text-warning fa fa-star"></i>
                                    <i className="text-muted fa fa-star"></i>
                                    <i className="text-muted fa fa-star"></i>
                                </li>
                                <li className="text-muted text-right">{items.price}</li>
                            </ul>
                            <a href="shop-single.html" className="h2 text-decoration-none text-dark">{items.designation}</a>
                            <p className="card-text">
                            {items.description}.
                            </p>
                            <p className="text-center"><a className="btn btn-success">Go Shop</a></p>
                            <p className="text-muted">Reviews (48)</p>
                        </div>
                    </div>
                </div>
    
    </>
    
    }