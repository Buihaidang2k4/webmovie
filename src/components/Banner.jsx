import IconRating from "../assets/rating.png";
import IconRatingHalf from "../assets/rating-half.png";
import ImgTemp from "../assets/temp-1.png"
import IconPlay from "../assets/play.png"


const Banner = () => {
  return (
    <div  className="w-full h-[600px] bg-[url('/banner.png')] bg-amber-600 bg-center bg-no-repeat bg-cover 
        relative">
        <div className="absolute w-full h-full top-0 left-0 bg-black opacity-40"/>
        <div className="w-full h-full flex items-center justify-center space-x-[30px] p-4 relative z-20 text-md">
            <div className="flex flex-col  space-y-5  items-baseline w-[50%]">
                <p className="text-white bg-linear-to-r from-red-600 to-red-400 py-1 px-3 rounded-2xl">TV Show</p>
                <div className="flex flex-col space-y-4">
                    <h2 className="text-white text-[40px] font-bold">Nghe nói em thích tôi </h2>
                    <div className="flex items-center  space-x-3">
                        <img src={IconRating} alt="rating" className="h-8 w-8"/>
                        <img src={IconRating} alt="rating" className="h-8 w-8"/>
                        <img src={IconRating} alt="rating" className="h-8 w-8"/>
                        <img src={IconRating} alt="rating" className="h-8 w-8"/>
                        <img src={IconRatingHalf} alt="rating" className="h-8 w-8"/>
                    </div>
                    <p className="text-white max-w-[500px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <div className="flex space-x-4">
                        <button className="bg-red-700 text-white px-4 py-2 rounded-2xl hover:bg-red-800 
                            transition duration-300">Watch Now</button>
                        <button className="bg-white text-black px-4 py-2 rounded-2xl hover:bg-gray-200 
                            transition duration-300">My List</button>
                    </div>
                </div>
            </div>
            <div className="w-[50%] flex items-center justify-center">
                <div className="w-[400px] h-[400px] relative group cursor-pointer">
                    <img src={ImgTemp} alt="banner" className="w-full h-full object-cover"/>
                    <div className="w-full h-full absolute flex items-center  justify-center 
                    top-0 left-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500  ease-in-out">
                        <img  src={IconPlay} className="w-16 h-16"/>
                    </div>
                </div>
            </div>
        </div>

    </div>
  )
}

export default Banner