import React from 'react'
import { Link } from 'react-router-dom'

const Header =() =>{
    return(
        <header className='py-4 flex justify-around bg-pink-200 '>
           <h1 className='text-3xl font-extrabold'>Logo</h1>
             <nav>
                <ol className=' flex gap-2.5'>
                   <li><Link to="/"> Home</Link></li>
                   <li><Link to="/about">About</Link></li>
                   <li><Link to="/login">Login</Link></li>
                   <li><Link to="/contact">contact</Link></li>
                </ol>
             </nav>


        </header>
    )
}

export default Header