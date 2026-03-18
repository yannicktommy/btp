import {Link} from "react-router-dom";

export const DashboardSidebarLink = ({to, icon, label, active, children}) => {
    const props = {}
    if (active) props.className = "active"
    return (
        <>
            <li {...props}>
                <Link to={to}><i className={icon}></i><span>{label}</span> {children} </Link>
            </li>
        </>
    )
}