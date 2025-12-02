export default function Card({title, value}){
    return(
        <>
            <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
                <h2 className="text-gray-600 text-sm">{title}</h2>
                <p className="text-3xl font-bold mt-2">{value}</p>
            </div>
        </>
    )
}