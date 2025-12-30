import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { CiSearch } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { MdFavoriteBorder } from "react-icons/md";
import abc from "./images/abc.png";
import done from "./images/done.png";
import { LuSettings2 } from "react-icons/lu";
import adidas from "./images/adidas.png";

const Navbar = () => {
  return (
    <div>
    <div className='flex justify-between'>
        <div className='text-3xl'>
        <h2>kee</h2>
        <h6>Mart</h6>
</div>
        <div className='flex gap-3.5 text-4xl'>
            <CiSearch />
            <CiShoppingCart />
            <IoIosNotificationsOutline />
            <MdFavoriteBorder />

        </div>
        </div>
        <div className="w-full max-w-screen-xl mx-auto">

              <Carousel autoPlay infiniteLoop showThumbs={false}>
  
    <div className="w-full h-[350px] overflow-hidden">
      <img
        src={abc}
        alt="banner"
        className="w-full h-full object-cover"
      />
    </div>

    <div className="w-full h-[350px] overflow-hidden">
      <img
        src={done}
        alt="banner"
        className="w-full h-full object-cover"
      />
    </div>
</Carousel>

           </div>
           {/* <div className='flex gap-3.5 text-4xl'>
            <div>
            <h1>Our Top Categories</h1>
            </div>
            <div className='text-2xl'>
              <h5>Sorted By:</h5>
            </div>
            <div className='text-2xl border-1'>
              <h6>All Category </h6>
              <LuSettings2 />
            </div>
           </div>
           <div>
            <div>
              <div className='w-3xs'>
                <img src={adidas} alt="" />
              </div>
              <h4 className='text-3xl '>Adidas</h4>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit <br /> Neque, non labore id <br />voluptate hic do</p>
            <p>Rs 4999</p>
            </div>
            
           </div> */}
    </div>
    
   
  )
}

export default Navbar