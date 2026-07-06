export default function Product({data}) {
    return (
        <>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ease-in-out border border-gray-100">
                <div className=" w-full bg-gray-200 flex items-center justify-center overflow-hidden">
                </div>

                <div className="p-4">
                    <img src={data.thumbnail}/>
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{data.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">{data.description}</p>

                    <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-bold text-indigo-600">{data.price}</span>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}