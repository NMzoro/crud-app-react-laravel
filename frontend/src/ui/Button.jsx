export function Button({color,value}){
    return(
        <>
            <button  type="submit" className={`btn btn-${color} mt-3`}>{value}</button>
        </>
    )
}