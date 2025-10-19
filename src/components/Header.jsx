import { NavigationMenu, NavigationMenuList, NavigationMenuItem } from '@radix-ui/react-navigation-menu';
import React from 'react';
import {Link,NavLink} from 'react-router-dom'

function Header(){


    return(
        <>
            
                    <div className='flex justify-center items-center mt-4'>
                        <div className='flex space-x-4'>

                    <NavLink to="/" className={({isActive}) =>
                        `text-center text-2xl p-2 font-mono ${isActive ? "text-gray-800" : "text-gray-400"} font-extrabold  `
                    
                }>Home</NavLink>
                    <NavLink to="/About" className={({isActive}) =>
                        `text-center p-2  text-2xl ${isActive ? "text-gray-800" : "text-gray-400"} font-mono font-extrabold mr-10 `
                    
                }
                >About</NavLink>
                    </div>

              
                </div> 
                
            
            
        </>
    )
}

export default Header;