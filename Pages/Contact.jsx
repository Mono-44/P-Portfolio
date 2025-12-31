export default function Contact() {
  return (
    <div id="Contact" className="space-y-10 flex flex-col pt-20 ">
        
            <h1 className="text-6xl flex flex-col items-center py-15 text-transparent [-webkit-text-stroke:1px_red] heading ">CONTACT ME</h1>

            {/* address */}

            <div className="flex space-x-15 justify-center">

                <div className=" border border-transparent bg-gray-900 hover:border-red-500 transition duration-300 rounded-2xl h-60 w-90 space-y-4 flex flex-col justify-center items-center">
                    <i class="fa-solid fa-location-dot text-red-600 text-2xl "></i>
                    <h1 className="text-white text-2xl nav">Address</h1>

                    <div className="flex flex-col items-center">
                        <p className="text-white">Jashore-7400 Police Line </p>
                        <p className="text-white">Jashore Khulna Division,Bangladesh</p>
                    </div>
                    
                </div>

                {/* Email */}

                <div className=" border border-transparent bg-gray-900 hover:border-red-500 transition duration-300 rounded-2xl h-60 w-90 space-y-4 flex flex-col justify-center items-center">
                    <i class="fa-solid fa-at text-2xl text-red-600"></i>
                    <h1 className="text-white text-2xl nav">E-Mail</h1>
                    <div className="flex flex-col items-center">
                        <p className="text-white hover:text-red-500">monoshijacharia@gmail.com</p>
                        <p className="text-white hover:text-red-500">monoshijacharjo09@gmail.com</p>
                    </div>
                    
                </div>

                {/* Call */}

                <div className=" border border-transparent bg-gray-900 hover:border-red-500 transition duration-300 rounded-2xl h-60 w-90 space-y-4 flex flex-col justify-center items-center">
                    <i class="fa-solid fa-phone text-red-600 text-2xl"></i>
                    <h1 className="text-white text-2xl nav">Call Me</h1>
                    <div className="flex flex-col items-center">
                        <p className="text-white hover:text-red-500">+8801914512445</p>
                        <p className="text-white hover:text-red-500">+8801331449003</p>
                    </div>
                    
                </div>
            </div>

            


    </div>
    
  )
}
