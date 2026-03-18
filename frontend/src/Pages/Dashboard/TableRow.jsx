/**
 * 
 * @param {profile:int,firstname:String,lastname:String,gender:String,email:String,password:String ,id:int} items
 * @returns 
 */


export default function TableRowComponents({items ,  handleDelete}){





return <>


<tr  key={items.id}>
								<td className="table-plus">
									<div className="name-avatar d-flex align-items-center">
										<div className="avatar mr-2 flex-shrink-0">
											<img
												src="src/assets/DeskApp/images/photo6.jpg"
												className="border-radius-100 shadow"
												width="40"
												height="40"
												alt=""
											/>
										</div>
										<div className="txt">
											<div className="weight-600"></div>
										</div>
									</div>
								</td>
								<td>{items.firstname}</td>
								<td>{items.lastname}</td>
								<td>{items.gender}</td>
								<td>{items.email}</td>
								
								
								<td>
									<div className="table-actions">
										<a href="#" data-color="#265ed7">
										<i className="fas fa-trash-alt"
                                        
                                        onClick={() => handleDelete(items.id)} // Appel de handleDelete avec l'ID de l'utilisateur
                                        />

										</a>
										<a href="#" data-color="#e95959">
										<i className="fas fa-edit"/>

										</a>
									</div>
								</td>
							</tr>


</>

}