import React from 'react'
import './Footer.css'

const Footer = () => {

    const CurrentYear = new Date().getFullYear();

  return (
        <footer className='footer'> 
            <p>   ©    {CurrentYear}  Sore Adebisi  |  Built by <a href=''>The Only Phellar</a> </p>
        </footer>
  )
}

export default Footer