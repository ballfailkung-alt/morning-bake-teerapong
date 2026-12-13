import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <MainLayout>

      <section className="rounded-xl 
                          px-6 py-16 text-center">

        <h2 className="text-3xl font-bold
                       text-brown-100 md:text-4xl">
          Welcome to Morning Bake
        </h2>

        <p className="mx-auto mt-4 max-w-2xl
                      text-teal-800">
         <img src="public/images/home.jpeg" alt="" />
        </p>

    <p className="font-bold text-brown-100 ">
            Freshly baked bread and pastries, made with love every morning
    </p>
        <a href="products">
        <button className="mt-6 rounded-lg bg-orange-700
                           px-6 py-3 text-white
                           hover:bg-purple-800">
          View Products
        </button></a>

      </section>


    </MainLayout>
  )
}

export default Home