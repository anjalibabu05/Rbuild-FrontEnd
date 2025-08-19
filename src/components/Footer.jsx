import React from 'react'
import { MdAttachEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


const Footer = () => {
    return (
        <div className='bg text-center text-light p-5'>
            <h4>Contact Us</h4>
            <h6 className='mt-4' ><MdAttachEmail  className='fs-4'/>Rbuilder@gmail.com</h6>
            <h6 className='mt-4' ><FaPhone  className='fs-4'/>78906433677</h6>
            {/* icons */}
            <FaWhatsapp />
            <FaInstagram />
            <FaLinkedin />
        </div>
    )
}

export default Footer