import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaBarsProgress } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import { getallbooksAPI } from '../../services/allAPI.JS'
import { SearchContext } from '../../context/SearchContextShare'

function Allbook() {

  const [token, setToken] = useState('')
  const [allbooks, setAllBooks] = useState([])
  const[categoryArray,setCategoryArray] = useState([])
  const [dummybooks,setDummybooks]=useState([])
 const {searchKey,setSearchKey}=useContext(SearchContext)

  

  const setArray = ()=>{
    let category = [];
    dummybooks.forEach(book=>{
      if(!category.includes(book.category)){
        category.push(book.category)
      }
    })
    setCategoryArray(category)
  }

  //filter
  const handleFilter=(s)=>{
    setAllBooks(dummybooks.filter(item=>item.category === s))
  }
  

  const getallbooks = async (searchKey) => {
    console.log(token);
    const reqHeader = {'Authorization': `Bearer ${token}`}
    try {
      const response = await getallbooksAPI(searchKey,reqHeader)
      console.log(response);
      setAllBooks(response.data.getbooks)
      setDummybooks(response.data.getbooks)
    } catch (err) {
      console.log("error" + err);

    }
  }

  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
  }, [])

  useEffect(() => {
    if (token) {
      getallbooks(searchKey)
    }
  }, [token,searchKey])

 useEffect(()=>{
    if(allbooks){
      setArray();
    }
  },[allbooks])

const handleSearch=()=>{
console.log(searchKey);

}


  return (
    <>
      <Header />


      {
        token ?
          <div>
            <div className='flex justify-center items-center flex-col my-5'>
              <h1 className='text-3xl font-bold my-5'>COLLECTIONS</h1>

              <div className='flex my-5'>
                <input
                  type="text" onChange={(e)=>setSearchKey(e.target.value)}
                  className='p-2 border border-gray-200 text-black w-100 placeholder-gray-600'
                  placeholder='Search By Title'
                />
                <button className='bg-blue-900 text-white p-2 ' onClick={handleSearch}>Search</button>
              </div>
            </div>

            {/* grid */}
            <div className='md:grid grid-cols-4 md:px-20 p-5 mb-10'>

              {/* filter */}
              <div className='col-span-1'>
                <div className='flex justify-between'>
                  <h1 className='text-2xl font-semibold'>Filter</h1>

                  <button className='text-2xl md:hidden'>
                    <FaBarsProgress />
                  </button>
                </div>


                <div className='md:block hidden'>
                  
               {
                categoryArray.map(s=>(<div className="mt-3">
              <input name='filter' type="radio" onClick={()=>handleFilter(s)} />
              <label for='filter' className='ms-3'>
                {s}
              </label>
            </div>))
                
                } 
<div className="mt-3">
              <input name='filter' type="radio" onClick={()=>getallbooks()} />
              <label for='filter' className='ms-3'>
                No-Filter
              </label>
            </div>
                  
                </div>
              </div>

              {/* books */}
              <div className='col-span-3'>
                <div className='md:grid grid-cols-4 mt-5 md:mt-0'>

                  {
                    allbooks?.length > 0 ?
                      allbooks?.map((item) => (<div className='shadow rounded p-3 mx-4 my-3'>
                        <img width={"100%"}
                          height={"300px"}
                          src={item.imageUrl}
                          alt="book " />
                        <div className='flex flex-col justify-center items-center mt-4'>
                          <p className='text-blue-700 font-bold text-lg'>book</p>
                          <p>{item.title} </p>
                          <Link to={`/view/${item._id}`} className='bg-blue-800 p-2 text-white'>View Book</Link>
                        </div>
                      </div>))
                      :
                      "error while fetching 😒"
                  }





                </div>
              </div>

            </div>
          </div>
          :
          <div className='container ps-60 pt-40 text-center'>
            <p className='font-bold py-5 text-3xl'>Please login...</p>
            <Link to={'/login'}>
              <button className='bg-black text-amber-50 py-2 px-10 rounded shadow-2xl'>Login</button>
            </Link>

          </div>
      }


    </>
  )
}

export default Allbook