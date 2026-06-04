import React from 'react'

function UserDB() {

  
    return(
        <div className=' h-screen flex gap-1'>
          <nav className='bg-pink-400 w-[20%] flex items-center'>
             <ol className='flex gap-2.5 flex-col'>
              <li>Profile</li>
              <li>Settings</li>
              <li><button className='p-2 bg-red-500 text-white rounded-md '>logout</button></li>
             </ol>


          </nav>
             <main className='flex-1 bg-mauve-500'></main>
        </div>
    )
}



export default UserDB