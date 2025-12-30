import React from 'react'
import Navbar from './Navbar'
import product from "./product";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Items = () => {
  const navigate=useNavigate()
  return (
    <>

      <div>
        <Navbar />

        <div className=" p-5 mt-30">
          <h2 className=" font-bold text-2xl mb-5 ">Popular Categories</h2>
          <div className="grid grid-cols-4 gap-6 ">
            {product.map((item, index) => (
              <div className="bg-blend-overlay shadow-2xl border-amber-50 p-4 " key={index}>
              
                <img
                  className=" ml-12 h-50 "
                  src={item.img}
                  alt=""
                  srcset=""
                />
                <h2 className="font-bold h-5 mt-2 mb-2">{item.brand}</h2>
                <p className="h-10 ">{item.discription}</p>
                <div className="flex text-amber-200 h-5 mt-5 ml-44">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <p>₹{item.price}</p>
<button
  type="button"
  onClick={() => navigate("/cart", { state: item })}
  className="bg-blue-600 p-2 w-full cursor-pointer rounded-md mt-2"
>
  Add to cart
</button>
              </div>
            ))}
          </div>
     
        </div>
      </div>
    </>
  );
};

export default Items