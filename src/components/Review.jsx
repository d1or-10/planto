import React from "react";
import stars from "../assets/stars.png";
import maxn from "../assets/maxn.png.jpg"
import venely from "../assets/venely.jpg"
import lii from "../assets/lii.jpg"
function Review() {
  return (
    <div id="review" className="pt-20 flex items-center justify-center flex-wrap flex-col">
      <h1
        className="
    
    relative inline-block text-center text-white font-semibold
    text-[55px] py-10 px-12 leading-none tracking-normal mb-20

    before:content-[''] before:absolute before:top-0 before:right-0
    before:w-20 before:h-20 before:border-t-[5px] before:border-r-[5px]
    before:[border-image-source:linear-gradient(136.03deg,#55B000_-1.83%,rgba(255,255,255,0.156606)_49.18%,#50790B_100%)]
    before:[border-image-slice:1]

    after:content-[''] after:absolute after:bottom-0 after:left-0
    after:w-20 after:h-20 after:border-b-[5px] after:border-l-[5px]
    after:[border-image-source:linear-gradient(136.03deg,#55B000_-1.83%,rgba(255,255,255,0.156606)_49.18%,#50790B_100%)]
    after:[border-image-slice:1]
    before:rounded-tl-[23px] before:rounded-tr-[23px]
    after:rounded-bl-[23px] after:rounded-br-[23px] 
  "
      >
        {" "}
        Customer Review
      </h1>
      <div className="flex items-center justify-between mt-20 ">
        <div className=" mx-15 w-100 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5 ">
          <div className=" flex items-center justify-start mb-5">
            <div>
              <img src={maxn} alt="maxn" className="w-22 h-22 rounded-full" />
            </div>
            <div className=" ml-5 flex items-start justify-center flex-col">
              <p className="text-white opacity-75">Maxn Raval</p>
              <img src={stars} alt="stars" />
            </div>
          </div>
          <p className="text-white opacity-75 text-[17px] font-normal leading-[100%] tracking-normal">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit facilis
            accusantium reiciendis natus eaque ut deserunt minima necessitatibus
            distinctio voluptates!
          </p>
        </div>
        <div className=" mx-15 w-100 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5 ">
          <div className=" flex items-center justify-start mb-5">
            <div>
              <img src={venely} alt="venely" className="w-22 h-22 rounded-full" />
            </div>
            <div className=" ml-5 flex items-start justify-center flex-col">
              <p className="text-white opacity-75">venely k</p>
              <img src={stars} alt="stars" />
            </div>
          </div>
          <p className="text-white opacity-75 text-[17px] font-normal leading-[100%] tracking-normal">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit facilis
            accusantium reiciendis natus eaque ut deserunt minima necessitatibus
            distinctio voluptates!
          </p>
        </div>
        <div className=" mx-15 w-100 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5 ">
          <div className=" flex items-center justify-start mb-5">
            <div>
              <img src={lii} alt="lii" className="w-22 h-22 rounded-full" />
            </div>
            <div className=" ml-5 flex items-start justify-center flex-col">
              <p className="text-white opacity-75">Lii thakur</p>
              <img src={stars} alt="stars" />
            </div>
          </div>
          <p className="text-white opacity-75 text-[17px] font-normal leading-[100%] tracking-normal">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit facilis
            accusantium reiciendis natus eaque ut deserunt minima necessitatibus
            distinctio voluptates!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Review;
