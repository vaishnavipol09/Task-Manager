export default function Input({label, value, onChange, type = "text"}){
    return(
        <>
            <div className="flex flex-col gap-1 w-full">
                <label className="text-sm text-gray-700">{label}</label>
                <input 
                    value={value}
                    onChange={(e)=> onChange(e.target.value)}
                    type={type}
                    className="border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"    
                    />
            </div>
        </>
    )
}