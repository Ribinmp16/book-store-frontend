import { buttonGroupTheme } from 'flowbite-react'
import React, { useState } from 'react'
import { CiUser } from 'react-icons/ci'
import { Link, useNavigate } from 'react-router-dom'
import { loginAPI } from '../services/allAPI.JS'
import { registerAPI } from '../services/allAPI.JS'
import { Bounce, ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { googleLoginAPI } from '../services/allAPI.JS'


function Auth({ register }) {

  //1. state creation
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  const navigate = useNavigate()

  const handleregister = async () => {
    console.log(userDetails);
    const { username, email, password } = userDetails
    if (!username || !email || !password) {
      alert("please fill the form")
    }
    else {
      try {
        const response = await registerAPI({ username, email, password })
        console.log(response);
        if (response.status == 200) {
          // alert(response.data.message)
          toast.success(response.data.message, {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
          setTimeout(() => {
            navigate('/login')
          }, 2000)
        }

        else if (response.status == 201) {
          // alert(response.data.message)
          toast.warn(response.data.message, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        } else {
          alert("Invalid operation")
        }
      } catch (err) {
        console.log(err);

      }

    }

  }

  //login
  const handlelogin = async () => {
    console.log(userDetails);
    const { email, password } = userDetails
    if (!email || !password) {
      alert("please fill the form")
    }
    else {
      try {
        const response = await loginAPI({ email, password })
        console.log(response);
        if (response.status == 200) {
          // alert(response.data.message)
          toast.success(response.data.message, {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
          setTimeout(() => {
            if(response.data.existinguser.role=="Admin")
             {
               navigate("/admin-home")
             }else{
              navigate("/")
             }
          }, 2000)
          sessionStorage.setItem("token", response.data.token)
          sessionStorage.setItem("userDetails", JSON.stringify(response.data.existinguser))

        }
        else if (response.status == 201) {
          // alert(response.data.message)
          toast.warn(response.data.message, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        } else {
          alert("Invalid operation")
        }
      }

      catch (err) {
        console.log(err);
      }



    }

  }

  //google authentication
  const handleGoogleAuth = async (credentialResponse)=>{
    const decoded = jwtDecode(credentialResponse.credential);
    console.log(decoded);
    try{
     const response = await googleLoginAPI({
      username:decoded.name,
      email:decoded.email,
      password:"google password",
      profile:decoded.picture
     })
     console.log(response);
     if(response.status == 200){
            navigate('/') 
          sessionStorage.setItem("token", response.data.token)
          sessionStorage.setItem("userDetails", JSON.stringify(response.data.existinguser))
     }
     
    }catch(err){
      console.log("Google error"+err);
      
    }
    
  }



  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url(https://img.freepik.com/free-photo/open-book-more-books_23-2148213810.jpg?t=st=1721778194~exp=1721781794~hmac=ccb27007259d20e3b0ac7ba53bfb8abba03070caa5b56b85535d3cbc7e9a87f9&w=1060)] bg-cover bg-center'>
        <div className='p-10'>
          <h1 className='text-3xl font-bold text-center text-white'>Book Store</h1>
          <div style={{ width: '400px' }} className="bg-black text-white p-5 flex flex-col justify-center items-center my-5">
            <div style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border mb-5 flex justify-center items-center'>
              <CiUser className='text-3xl' />
            </div>
            <h1 className='text-2xl'>{register ? "register" : "login"}</h1>
            <form className='my-5 w-full'>

              {register &&
                <input type="text" onChange={e => setUserDetails({ ...userDetails, username: e.target.value })} placeholder='Username' className='bg-white w-full rounded
               placeholder-gray-500 mb-5 text-black' />
              }

              <input type="text" onChange={e => setUserDetails({ ...userDetails, email: e.target.value })} placeholder='Email ID' className='bg-white w-full rounded
               placeholder-gray-500 mb-5 text-black' />
              <div className='flex items-center'>
                <input type="password" onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} placeholder='Password' className='bg-white w-full rounded
               placeholder-gray-500 mb-5 text-black' />
              </div>
              <div className='flex justify-between mb-5'>
                <p className='text-sm text-orange-300'>Never share your password with others</p>
                <button className='text-sm underline'>Forgot Password</button>
              </div>
              <div className='text-center'>
                {
                  register ?
                    <button type='button' onClick={handleregister} className='bg-green-700 p-2 w-full rounded'>Register</button> :
                    <button type='button' onClick={handlelogin} className='bg-green-700 p-2 w-full rounded'>Login</button>
                }
              </div>
              <div className='text-center my-5'>
                {
                  register ? <div>
                   
                    <GoogleLogin
                      onSuccess={credentialResponse => {
                        console.log(credentialResponse);
                      }}
                      onError={() => {
                        console.log('Login Failed');
                      }}
                    />
                     <p className='text-blue-600'>Are you already a user? <Link to={'/login'} className='underline ms-5'
                    >Login</Link> </p>
                  </div>
                    :
                    <div>
                        <GoogleLogin
                      onSuccess={credentialResponse => {
                        console.log(credentialResponse);
                        handleGoogleAuth(credentialResponse)
                      }}
                      onError={() => {
                        console.log('Login Failed');
                      }}
                    />
                    <p className='text-blue-600'>Are you a new user? <Link to={'/register'} className='underline ms-5'
                    >Register</Link> </p>
                    </div>
                }
              </div>
            </form>
          </div>
          <ToastContainer
            position="top-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
            transition={Bounce}
          />
        </div>
      </div>
    </>
  )
}

export default Auth
