import {useSelector} from "react-redux";
import {Navigate, useLocation} from "react-router-dom";
import {ROLES} from "../../../config/app.js";
import {isGranted} from "../../helper/helper.jsx";

function ValidateCodeRoute({children}) {
    const {isAuth, loading, currentUser } = useSelector((state) => state.userStore)
    const location = useLocation()
    const roles = [ROLES.ADMIN, ROLES.ROOT]

    if (isAuth && !currentUser.status) return loading ? <div>Loading</div> : children

    const from =  (isAuth && currentUser.status) ? (isGranted({user: currentUser, roles}) ? '/admin/Tclient' : '/') : '/login'

    return <Navigate to={from} state={ {from: location}}/>
}



export default ValidateCodeRoute
