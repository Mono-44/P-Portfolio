
export default function Home(){
    return(
        <div className="">
            {/* navbar */}
            <nav className="flex justify-between px-30 py-5 text-white items-center text-1xl fixed  top-0 left-0 w-full  "> 
                {/* logo */}
                <span className="text-3xl logo text-red-500 relative inline-block after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0 after:bg-red-600 after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full">MoNoSHIJ.</span>
                <ul className="flex space-x-7 nav">
                    <li className="hover:bg-red-600 rounded-2xl px-2  flex transition duration-300"><a className="space-x-1" href="#"><i class="fa-solid fa-house"></i><span>HOME</span></a></li>

                    <li className="hover:bg-red-600 rounded-2xl px-2  flex transition duration-300 "><a className="space-x-1" href="#About"><i class="fa-solid fa-circle-info "></i><span>ABOUT</span></a></li>

                    <li className="hover:bg-red-600 rounded-2xl px-2 flex transition duration-300"><a className="space-x-1" href="#skills"><i class="fa-solid fa-bars"></i><span>SKILLS</span></a></li>

                    <li className="hover:bg-red-600 rounded-2xl px-2 flex transition duration-300"><a className="space-x-1" href="#Contact"><i class="fa-solid fa-phone"></i><span>CONTACT</span></a></li>
                </ul>
                
                {/* social link */}

                <div className=" space-x-9 curser-pointer text-2xl cursor-pointer">
                    <a target="blank" href="https://www.facebook.com/share/17rNESpZVt/"><i className="fa-brands fa-facebook hover:text-red-500 transition duration-300"></i></a>
                    <a target="blank" href="https://www.instagram.com/pekka_4x?utm_source=qr&igsh=MWMxOXA2endwb2s2"><i class="fa-brands fa-instagram  hover:text-red-500 transition duration-300"></i></a>
                    <a target="blank" href="https://github.com/Mono-44"><i class="fa-brands fa-github  hover:text-red-500 transition duration-300"></i></a>
                    <a target="blank" href="https://www.linkedin.com/in/pekka-acharia-a22397331"><i class="fa-brands fa-square-linkedin  hover:text-red-500"></i></a>
                </div>
            </nav>

                {/* herosection */}

            <div className="flex">
                <div className="text-white px-30 py-50 ">
                <h1 className="text-5xl flex">HELLO <p className="text-red-600">!</p></h1>
                <p className="para text-6xl text-red-600">I'm Monoshij Acharia</p>
                <p className="text-3xl para text-red-500 ">Frontend Developer.</p>
                <p className="des text-3xl" > Messy Roads,Quiet Healing,New Sunsets,<br /> Softer Dreams,<br />This Journey Feels Like Home. </p><br />
                <span className="bg-red-600 rounded-full p-3 hover:bg-red-800 transition duration-300 cursor-pointer "><a href="src\assets\CV.pdf" target="blank">View My CV</a><i className="fa-solid fa-arrow-right "></i> </span>
                
            

            </div>

            <img className="h-85 w-100% mt-35" src="src\assets\home.png" alt="" />
            
            </div>
            

            

            {/* <div className="flex flex-col items-center  text-transparent [-webkit-text-stroke:1px_white]  ">
                <p className="roboto text-9xl animate-bounce   ">WEB DESIGN</p>
            </div> */}

            
        
                
        
            
           
                
                
            
        </div>
       
        
    )
}