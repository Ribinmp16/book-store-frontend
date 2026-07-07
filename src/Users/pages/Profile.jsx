// Profile.jsx

import React, { useEffect, useState } from "react";
import Edit from "../Components/Edit";
import { Tabs, TabItem, Card, Button } from "flowbite-react";
import { HiUserCircle, HiAdjustments } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import Header from "../Components/Header";

export default function Profile() {

  //1.create a state to hold all book details

  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    noofpages: "",
    imageUrl: "",
    price: "",
    dprice: "",
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    UploadedImages: []
  }
  )
  const [preview, setPreview] = useState('')
  const [previewList, setPreviewList] = useState([])
  const [token, setToken] = useState('')


  const handleAddBook = async () => {
    const {
      title,
      author,
      noofpages,
      imageUrl,
      price,
      dprice,
      abstract,
      publisher,
      language,
      isbn,
      category,
      UploadedImages
    } = bookDetails

    console.log(bookDetails);

    const reqHeader = {
      'Authorization': `Bearer ${token}`
    }
    const reqBody = new FormData()

    for (let key in bookDetails) {
      if (key !== "UploadedImages") {
        reqBody.append(key, bookDetails[key])
      }
      else {
        bookDetails.UploadedImages.forEach((file) => {
          reqBody.append("UploadedImages", file)
        })
      }
    }


    try {
      const response = await AddABookAPI(reqBody, reqHeader)
      console.log(response);
      if (response.status == 200) {
        alert(response.data.message)
      } else {
        alert("err")
      }
    }
    catch (err) {
      console.log("error" + err);
    }
  }

  //display images
  const handleUpload = (e) => {
    console.log(e.target.files);
    let imageArray = bookDetails.UploadedImages

    imageArray.push(e.target.files[0])
    console.log(imageArray);
    setBookDetails({ ...bookDetails, UploadedImages: imageArray })

    //image file to image url
    const imageUrl = URL.createObjectURL(e.target.files[0])
    console.log(imageUrl);
    setPreview(imageUrl)

    let previewListArray = previewList
    previewListArray.push(imageUrl)
    setPreviewList(previewListArray)
    console.log(previewList)
  }

  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
  }, [])


  return (
    <div className="bg-white min-h-screen">
      <Header />
      <div className="">
        <div className="h-56 bg-slate-900 relative">
          <img
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
            className="w-44 h-44 rounded-full border-4 border-white absolute left-20 -bottom-20 object-cover"
          />
        </div>

        <div className="px-20 pt-28 flex justify-between">
          <div>
            <div className="flex">
              <h1 className="text-5xl font-bold me-5">Alen Luka  </h1>
              <img src="https://www.freeiconspng.com/uploads/blue-tick-icon-1.png" width={'20px'} height={'20px'} alt="" />

            </div>
            <p className="mt-4 text-gray-600 max-w-4xl">
              Book Store user        </p>
          </div>
          <Edit />
        </div>

        <div className="px-20 mt-10">
          <Tabs aria-label="Profile" variant="underline">
            <TabItem title="Sell Book" icon={HiUserCircle}>
              <div className="bg-gray-200 rounded-lg p-10 mt-6">

                <div className="bg-gray-200 rounded-lg p-10 mt-5">

                  <h2 className="text-5xl font-semibold text-center mb-10">
                    Book Details
                  </h2>

                  <form>

                    <div className="grid grid-cols-2 gap-6">

                      <input onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })}
                        type="text" placeholder="Title"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })}
                        type="text" placeholder="Publisher"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })}
                        type="text" placeholder="Author"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })}
                        type="text" placeholder="Language"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, noofpages: e.target.value })}
                        type="number" placeholder="No of Pages"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })}
                        type="text" placeholder="ISBN"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })}
                        type="text" placeholder="Category"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })}
                        type="number" placeholder="Price"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, dprice: e.target.value })}
                        type="number" placeholder="Discount Price"
                        className="p-3 rounded" />

                      <input onChange={(e) => setBookDetails({ ...bookDetails, imageUrl: e.target.value })}
                        type="text" placeholder="Image Url"
                        className="p-3 rounded" />

                    </div>



                    <textarea
                      rows={5}
                      onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })}
                      placeholder="Abstract"
                      className="w-100 mt-6 rounded p-3" />

                    <div className="mt- text-center">
                      <label htmlFor="img">
                        {/* accept image in the format of file */}
                        <input onChange={(e) => handleUpload(e)} id="img" hidden type="file" />
                        {
                          previewList.length < 3 ? <img src={preview ? preview : "https://cdn1.iconfinder.com/data/icons/round-vol-4/512/uploading-512.png"} width={'100px'} className="ms-auto cursor-pointer" /> : ""
                        }

                      </label>
                      {
                        preview &&
                        <div className="w-150 ms-100 flex justify-around">

                          {

                            previewList?.map(item => (
                              <img src={item} width={'100px'} height={'100px'} />
                            ))
                          }
                          {
                            previewList?.length < 3 &&

                            <label htmlFor="img">
                              {/* accept image in the format of file */}
                              <input onChange={(e) => handleUpload(e)} id="img" hidden type="file" />
                              <img src="https://cdn1.iconfinder.com/data/icons/round-vol-4/512/uploading-512.png" width="170" className="ms-auto cursor-pointer" />
                            </label>


                          }
                        </div>

                      }

                    </div>

                    <div className="flex justify-end gap-4 mt-6">

                      <button
                        type="reset"
                        className="bg-orange-500 px-6 py-2 rounded text-white">
                        Reset
                      </button>

                      <button onClick={handleAddBook}
                        type="button"
                        className="bg-green-600 px-6 py-2 rounded text-white">
                        Submit
                      </button>

                    </div>

                  </form>

                </div>
              </div>
            </TabItem>

            <TabItem title="Book Status" icon={MdDashboard}>
              <Card className="w-75 shadow-lg rounded-xl">

                <img
                  src="https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg"
                  alt="Book"
                  className="h-64 w-full object-cover rounded-lg"
                />

                <div className="mt-4">
                  <h5 className="text-2xl font-bold text-gray-900">
                    Atomic Habits
                  </h5>

                  <p className="text-gray-600 mt-2">
                    <strong>Author :</strong> James Clear
                  </p>

                  <p className="text-gray-600">
                    <strong>Category :</strong> Self Help
                  </p>

                  <p className="text-gray-600">
                    <strong>Language :</strong> English
                  </p>

                  <p className="text-lg font-semibold text-green-600 mt-2">
                    ₹499
                  </p>

                  <span className="inline-block mt-3 px-3 py-1 bg-green-600 text-white rounded-full text-sm">
                    Available
                  </span>


                </div>

              </Card>


            </TabItem>


            <TabItem title="Purchase History" icon={HiAdjustments}>
              <Card className="w-75 shadow-lg rounded-xl">

                <img
                  src="https://images-na.ssl-images-amazon.com/images/I/81gepf1eMqL.jpg"
                  alt="Book"
                  className="h-64 w-full object-cover rounded-lg"
                />

                <h5 className="text-2xl font-bold mt-4">
                  Clean Code
                </h5>

                <p className="text-gray-600">
                  Robert C. Martin
                </p>

                <p className="font-semibold text-green-600 mt-2">
                  ₹699
                </p>

                <p className="text-sm text-gray-500">
                  Purchased On : 25 June 2026
                </p>



              </Card>
            </TabItem>
          </Tabs>
        </div>
      </div>
    </div>
  );
}