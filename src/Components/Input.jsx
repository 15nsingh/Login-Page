export const InputBox = ({placeholder, type, onChange, value}) => {
    return(
        <input type={type} placeholder={placeholder} onChange={onChange} value={value} className="h-10 w-80 bg-textbox text-white placeholder-subtext outline-none rounded-lg px-8"/>
    )
}