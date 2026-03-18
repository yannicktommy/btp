import { Link } from "react-router-dom";
import Spinner from "./Spinner/Spinner.jsx";

export function Button ({label, loading = false, spinnerSize = 20, type= 'submit', ...props}) {
    return (
        <>
            <div className="form-group text-center">
                <button className="btn btn-primary account-btn" type={type} {...props}> {label} {loading && <Spinner size={spinnerSize}/>}</button>
            </div>
        </>
    )
}

export const AddButton = ({label, to}) => {
    return (
        <>
            <div className="col-sm-8 col-9 text-right m-b-20">
                <Link to={to} className="btn btn btn-primary btn-rounded float-right"><i className="fa fa-plus"></i> {label} </Link>
            </div>
        </>
    )
} 