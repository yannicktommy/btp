import './Spinner.css'

const Spinner = ({size = 20}) => {
    return (
        <>
            <div className="spinner" style={{ '--spinner-size': `${size}px` }}>
                <div></div><div></div><div></div><div></div>
            </div>
        </>
    )
}

export default Spinner