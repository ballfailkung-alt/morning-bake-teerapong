        function ProductCard({id,name,description,image,price}) {
  return (
    <div className="w-80 rounded-xl bg-white p-6 shadow">
      <h2 className="text-2xl font-bold">
        {id}
      </h2>

      <p className="mt-2 text-gray-500">
        {name}
      </p>

      <p className="mt-4 text-gray-700">
        {description}
      </p>
   <img src={image}/>
      <p className="mt-4 text-orange-700">
        {price} บาท
      </p>

    </div>
  )
}

export default ProductCard
