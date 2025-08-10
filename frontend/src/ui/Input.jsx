export function Input({ label, type, name, value, change }) {
    const id = `input-${name}`;
    
    return (
        <div className="form-group">
            <label htmlFor={id} className="form-label">{label}</label>
            <input
                type={type}
                name={name}
                id={id}
                value={value}
                onChange={change}
                className="form-control"
                aria-label={label}
            />
        </div>
    );
}
export function Select({label,name,value,change,category}){
    const id = `select-${name}`
    return(
        <>
        <div className="form-group">
            <label htmlFor={id} className="form-label">{label}</label>
            <select
                name={name}
                id={id}
                value={value}
                onChange={change}
                className="form-select"
                aria-label={label}
            >
                <option value="">Select the option</option>
                {category && category.map((element)=>{
                    return <option key={element.id} value={element.id}>{element.name_category}</option>
                })}
            </select>
        </div>
        </>
    )
}