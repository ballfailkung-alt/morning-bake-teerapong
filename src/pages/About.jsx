import MainLayout from '../layouts/MainLayout'

function About() {
  return (
    <MainLayout>
   
      <div className="flex flex-wrap items-center">

        

        <p className="mx-auto mt-4 max-w-2xl
                      text-teal-800">
         <img src="public/images/About.jpeg" alt="" />
         
        </p>
        <div>
 <p className="text-2xl font-bold
                       text-brown-100 md:text-2xl">
          Morning Bake
        </p>

        <p className="text-1xl font-bold
                       text-brown-100 md:text-1xl">
          Location : Nakhonpathom Thailand
        </p>

        <p className="text-1xl font-bold
                       text-brown-100 md:text-1xl">
          Open Hours : 08:00 - 17:30
        </p>

    <p className="text-1xl font-bold
                       text-brown-100 md:text-1xl">
          Tel : 081-xxx-xxxx
        </p>
        </div>


     

      </div>
      

    </MainLayout>
  )
}

export default About