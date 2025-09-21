import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      {
        [
            {to:'/',label:"Home"},
            {to:'/sign-up',label:"Sign Up"},
            {to:'/sign-in',label:"Sign In"},
            {to:'/login', label:"Login"}
        ].map((link,index) => (
            <div key={index}>
                <li>
                    <Link to={link.to}>
                   
                    </Link>
                </li>
            </div>
        ))
      }
    </div>
  )
}

export default Navbar
