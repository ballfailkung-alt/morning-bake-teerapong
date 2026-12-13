import React from 'react'
import MainLayout from '../layouts/MainLayout'
import products from '../products'
import ProductCard from '../components/ProductCard'

const Products = () => {
  return (
    <MainLayout>
      

        <div className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-3">
                     

         {products.map((product) => (
          <ProductCard
             image={product.image}
             name={product.name}
             description={product.description}
             price={product.price}
             /> 
        ))} 
</div>
    </MainLayout>
  )
}

export default Products