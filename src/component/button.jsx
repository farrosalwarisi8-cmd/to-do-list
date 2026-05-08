function Button1 ({children, onClick, type = 'button', variant = "primary"}) {
    
    const base = 'px-4 py-2 rounded-lg text-white w-67 text-sm font-medium transition-colors duration-200 hover:trasition-transform hover:translate-y-1 hover:scale-105 hover:duration-300 hover:ease-in-out focus:outline-none';
    const style = {
        primary: "bg-blue-500 hover:bg-blue-600",
        success: "bg-green-500 hover:bg-green-600",
        warning: "bg-yellow-500 hover:bg-yellow-600",
        danger: "bg-red-500 hover:bg-red-600"
    }
    return (

        <button 
        type={type} 
        onClick={onClick} 
        className={`${base} ${style[variant]}`} >
            {children}
        </button>
    )
}

export default Button1;