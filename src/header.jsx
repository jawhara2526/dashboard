function Header(){
    return <>
    
    
    <div className=" flex">
        <div className="bg-green-500 w-[300px] h-[500px]  mt-2 ml-4  pt-8 mb-4">
            <i class=" pb-10   text-white text-2xl ml-60 fa-solid fa-bars"></i>
            <div className="text-2xl text-white flex items-center pt-3 mb-4 ml-5 ">
                <i class="fa-solid fa-calendar"></i>
                <h1>Dashboard</h1>
            </div>
            <div className="text-2xl text-white flex items-center  pt-3 mb-4  ml-5">
                <i class="fa-brands fa-product-hunt"></i>
                <h1>Product</h1>
            </div>
            <div className="text-2xl text-white flex items-center pt-3 mb-4 ml-5 ">
              <i class="fa-solid fa-desktop"></i>
                <h1>Services</h1>
            </div>
            <div className="text-2xl text-white flex items-center pt-3 mb-4 ml-5 ">
               <i class="fa-solid fa-person-breastfeeding"></i>
                <h1>Attendance</h1>
            </div>
            <div className="text-2xl text-white flex items-center pt-3 mb-4 ml-5 ">
               <i class="fa-regular fa-headphones"></i>
                <h1>Help</h1>
            </div>
             </div>
            <div className="flex mt-7 ml-7 justify-center gap-5">
                <div className="w-[250px] h-[130px]  bg-orange-600 rounded-xl text-2xl text-black  text-center px-4 py-2">
                    <h1 className="pt-6 text-3xl">Courses</h1>

                </div>
                <div className="w-[250px] h-[130px]  bg-blue-600 rounded-xl text-2xl text-black  text-center px-4 py-2">
                    <h1 className="pt-6 text-3xl">Employee</h1>

                </div>
                <div className="w-[250px] h-[130px]  bg-yellow-600 rounded-xl text-2xl text-black  text-center px-4 py-2">
                    <h1 className="pt-6 text-3xl">Classes</h1>

                </div>
            </div>
       
    </div>



    </>
}
export default Header