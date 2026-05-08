function Input ({label, name, value, onChange, placholder, type}) {
    return (
        <>
        <p>{label}</p>
        <input className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none w-67"
        type={type} 
        name={name} 
        value={value} 
        onChange={onChange} 
        placeholder={placholder}/>
        </>
    )
}

export default Input;