import { useEffect } from "react"
import TableRowComponents from "../TableRow.jsx"
import {useDispatch, useSelector} from "react-redux";
import {getUsersThunk} from "../../../store/thunk/userThunk.js";
import {Button} from "../../../Component/ui/Button.jsx";


export default function TableClient(){
	const {listUsers, loading} = useSelector(store => store.userStore)
	const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getUsersThunk())
    }, []); // Effectuer cela une seule fois au montage du composant

	// Fonction pour supprimer un utilisateur
	const handleDelete = async (id) => {
		console.log(id)
	  }
	return <>
    <div className="main-container">
			<div className="xs-pd-20-10 pd-ltr-20">
				<div className="title pb-20">
					<h2 className="h3 mb-0"> Table Clients</h2>
				</div>

				<div className="card-box pb-10">
					<div className="h5 pd-20 mb-0">Recent clients</div>
					<table className="data-table table nowrap">
						<thead>

							<tr>
								<th className="table-plus">Profile</th>
								<th >Firstname </th>
								<th>Lastname</th>
								<th>Gender</th>
								<th>Email</th>
								
								<th className="datatable-nosort">Actions</th>
							</tr>
						</thead>
						<tbody>
						
							{
							listUsers.items.map((items,index) => <TableRowComponents key={index} items={items}  handleDelete={handleDelete}/>)
							}


						</tbody>
					</table>
				</div>

				<div className="title pb-20 pt-20">
					<button type="button" className="btn btn-primary">Ajouter</button>
					{
						listUsers.nextPage && <Button type='button' label='voir +' loading={loading} onClick={() => {dispatch(getUsersThunk(listUsers.nextPage))}}></Button>
					}
				</div>

			
			
			</div>
		</div>
    
    </>
}