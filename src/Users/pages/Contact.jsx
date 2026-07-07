import React from 'react'
import Header from '../Components/Header'
import { FaLocationDot, FaPhone } from 'react-icons/fa6'
import { IoIosMail } from 'react-icons/io'



function Contact() {
  return (
    <>
      <Header/>
<div className='justify-center items-center place-items-center mt-5'>
  <p className='text-3xl '>Contacts</p>
  <p className='p-10'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque ex facilis doloribus reprehenderit accusamus! Itaque,
     esse consequatur odio rem dolores aperiam, ratione error modi repellendus hic ipsam enim ea quam! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste facilis dolores hic iure distinctio rerum dignissimos, blanditiis nobis dolorem commodi. Reprehenderit, possimus! Consectetur doloremque vitae officia, corporis eaque repellendus! Sint.
     </p>
</div>
<div className='flex justify-around m-8'>
  <p className='flex ms-10'><FaLocationDot className='me-2'/>123 Main street,Apt 48, Anytown,CA 91234</p>
  <p className='flex'><FaPhone className='me-2'/>+91 76368765346</p>
  <p className='flex me-40'><IoIosMail className='me-2' />bookstore@gmail.com</p>
</div>
<div className='flex justify-center p-3'>
  <div style={{width:"400px",height:"400px"}} className='bg-gray-400 place-items-center rounded me-10 '>
    <p className='mt-10'>Send me a message</p>
    <input type="text" placeholder='Name' className=' ms-8 w-80 h-8 rounded mt-3' />
    <input type="text" placeholder='Email ID' className=' ms-8 w-80 h-8 rounded mt-3' />
    <input type="text" placeholder='Message' className=' ms-8 w-80 h-50 rounded mt-3' />

  </div>
<div>
 <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3922.7227472857057!2d76.2133565!3d10.522489600000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ef5cee5d845b%3A0xa1e3583f9391e59b!2sLuminar%20Technolab%20-%20Software%20Training%20Institute%20in%20Thrissur!5e0!3m2!1sen!2sin!4v1780047182194!5m2!1sen!2sin" width="600" height="400" className='rounded'></iframe>
</div>
</div>

    </>
  )
}

export default Contact
