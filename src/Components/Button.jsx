export const Button = ({
    disabled,
    children,
    onClick,
    reference
}) => {
    return(
        <button onClick={onClick} ref={reference} className={`h-10 w-80 rounded-lg cursor-pointer ${disabled ? "bg-subtext text-white" : "bg-highlight text-black"} font-medium`}>{children}</button>
    )
}