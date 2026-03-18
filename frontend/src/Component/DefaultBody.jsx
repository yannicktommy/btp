import {useEffect} from "react";

function DefaultBody({children}) {
    useEffect(() => {
        document.body.className = 'bg-default'
    }, []);

    return children
}

export default DefaultBody