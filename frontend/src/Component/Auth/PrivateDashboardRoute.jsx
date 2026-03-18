import {useSelector} from "react-redux";
import {Navigate, useLocation} from "react-router-dom";
import {User} from "../../models/userModel.js";
import {ROLES} from "../../../config/app.js";

function PrivateDashboardRoute({children}) {
    const {isAuth, loading} = useSelector((state) => state.userStore)
    const location = useLocation()
    const {currentUser} = useSelector((state) => state.userStore)

    return isAuth ? ((new User()).hydrate(currentUser).isGranted([ROLES.ROOT,ROLES.ADMIN]) ? children : <Navigate to="/" />)
        : (
            loading ? <div>Loading</div> : <Navigate to="/auth/login" state={ {from: location}}/>
        )
}

export default PrivateDashboardRoute