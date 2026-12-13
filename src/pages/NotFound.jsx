import MainLayout from '../layouts/MainLayout'

function NotFound() {
  return (
    <MainLayout>

      <div className="py-16 text-center">

        <h2 className="text-6xl font-bold text-red-500">
          404
        </h2>

        <h3 className="mt-4 text-2xl font-bold">
          Page Not Found
        </h3>

        <p className="mt-2 text-gray-600">
          The page you are looking for does not exist.
        </p>
<a href="/">
        <button className="mt-6 rounded-lg bg-orange-700
                           px-6 py-3 text-white
                           hover:bg-purple-800">
          Home
        </button></a>

      </div>

    </MainLayout>
  )
}

export default NotFound