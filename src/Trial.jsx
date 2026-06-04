import React, {useEffect, useState}from "react";
function Trial() {
    const [ holdData,setData]=useState();

    useEffect(()=>{
      fetch('https://fakestoreapi.com/products')
      .then(response =>response.json())
      .then(data =>setHoldData(data))
    },[])


  return (
   <div className=" h-screen bg-[#151414] grid grid-cols-5 gap-2">
     {
      holdData ?
       holdData.map((item)=>(
        <div className="h-[210px]w-[150px] bg-slate-500 p-2">
        <div className=" h-150px bg-sky-200 rounded-md p-2">
          <img src={item.image} className="h-32.5 w-full" />
        </div>
         <h3 className=" font-semibold whitespace-nowrap overflow-hidden text-ellipsis">{item.title}</h3>
           <p className=" text-[14px] font-medium">$#8356;{item.price}</p>

        </div>
       ))
       :(<p className=" animate-pulse">Loading ....</p>)
     }

   </div>
  )
}

export default Trial
