import {useSelector} from "react-redux";
import {Navigate, useLocation} from "react-router-dom";
import {ROLES} from "../../../config/app.js";
import {isGranted} from "../../helper/helper.jsx";

function PublicRoute({children}) {
    const {isAuth, loading, currentUser } = useSelector((state) => state.userStore)
    const location = useLocation()
    const roles = [ROLES.ADMIN, ROLES.ROOT]

    const from = !currentUser.status ? '/code' : (isGranted({user: currentUser, roles}) ? '/admin/Tclient' : '/')

    return isAuth ? <Navigate to={from} state={ {from: location}}/>
        : (
            loading ? <div>Loading</div> : children
        )
}



export default PublicRoute
