import React,{useEffect, useState} from "react";

function Eatry() {

   let [holdData, setHoldData]=useState()

    useEffect(()=>{
      fetch('https://food-backend-3xb1.onrender.com/restaurants')
      .then(response =>response.json())
      .then(data =>setHoldData(data));
    },[])


       
  return (
    <div className="h-screen bg-amber-600 h-[200px]" >
       {
          holdData ?
         holdData.map((item)=>(
        <div className="h-[250px] bg-pink-500 p-2">
        <div className=" h-650px w-[300px]   p-2">
          <img src={item.image} className="h-32.5 w-full" />
        </div>
         <h3 className=" font-extrabold whitespace-nowrap overflow-hidden text-ellipsis text-4xl">{item.name}</h3>
           <p className=" text-[14px] font-medium ">{item.address}</p>
           <p className=""></p>

        </div>
       ))
       :(<p className=" animate-pulse">Loading ....</p>)


       }
    </div>
  )
  
}

export default Eatry