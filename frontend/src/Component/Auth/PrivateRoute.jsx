import {useSelector} from "react-redux";
import {Navigate, useLocation} from "react-router-dom";

function PrivateRoute({children}) {
    const {isAuth, loading} = useSelector((state) => state.userStore)
    const location = useLocation()

    return isAuth ? children
        : (
            loading ? <div>Loading</div> : <Navigate to="/login" state={ {from: location}}/>
        )
}

export default PrivateRoute