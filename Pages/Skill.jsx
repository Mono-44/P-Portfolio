export default function Skill(){
    return(
        <div id="skills">
            <h1 className="text-6xl flex flex-col font-bold text-transparent [-webkit-text-stroke:1px_red] items-center py-20 heading ">MY SKILLS</h1>
            <div className="flex ml-25 ">
                <div className="flex space-x-4">
                    <div className="space-y-4 ">
                        <div className=" h-50 w-90 rounded-2xl text-white flex flex-col justify-center pl-10 space-y-4 bg-red-600 hover:bg-red-300 hover:text-black  transition duration-300">
                            <i class="fa-solid fa-code text-3xl"></i>
                            <h1 className="font-bold text-3xl ">Web Development</h1>
                            <p className="font-semibold">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Quis quasi fuga quas magni optio.</p>
                        </div> 

                        <div className="h-50 w-90 rounded-2xl text-white flex flex-col justify-center pl-10 space-y-4 bg-red-600 hover:bg-red-300 hover:text-black transition duration-300 ">
                            <i class="fa-solid fa-paintbrush text-3xl "></i>
                            <h3 className="font-bold text-3xl">UL/UX Design</h3>
                            <p className="font-semibold">Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />Fuga necessitatibus nulla cum asperiores ad!</p>
                        </div>
                    </div>

                    <div className="space-y-4 ">
                        <div className="h-50 w-90 rounded-2xl text-white flex flex-col justify-center pl-10 space-y-3 bg-red-600 hover:bg-red-300 hover:text-black transition duration-300">
                            <i class="fa-solid fa-leaf text-3xl"></i>
                            <h3 className="font-bold text-3xl">MongoDB</h3>
                            <p className="font-semibold">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Qui magnam quos facere laudantium praesentium.</p>
                        </div>

                        <div className="h-50 w-90 rounded-2xl text-white flex flex-col justify-center pl-10 space-y-4 bg-red-600 hover:bg-red-300 hover:text-black transition duration-300">
                            <i class="fa-brands fa-react text-3xl"></i>
                            <h2 className="font-bold text-3xl">React</h2>
                            <p className="font-semibold">Lorem ipsum dolor sit amet consectetur adipisicing <elit className="br"></elit> Similique qui temporibus animi perspiciatis quaerat!</p>
                        </div>
                    </div>

                </div>
                <img className="ml-40  h-100 w-100%" src="src\assets\skills.png" alt=""/>
            </div>
        </div>
    )
}