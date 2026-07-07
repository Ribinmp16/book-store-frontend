import { commonAPI } from "./commonAPI";
import { serverUrl } from "./ServerUrl";

//register
export const registerAPI =(reqBody)=>{
    return commonAPI('POST',`${serverUrl}/api/register`,reqBody,{})
}

//login
export const loginAPI =(reqBody)=>{
    return commonAPI('POST',`${serverUrl}/api/login`,reqBody,{})
}

//google Login
export const googleLoginAPI =(reqBody)=>{
    return commonAPI('POST',`${serverUrl}/api/googleLogin`,reqBody,{})
}

//get all-books
export const getallbooksAPI =(searchKey,reqHeader)=>{
    return commonAPI('GET',`${serverUrl}/api/books?search=${searchKey}`,{},reqHeader)
}

//get home book
export const gethomebooksAPI =()=>{
    return commonAPI('GET',`${serverUrl}/api/homebooks`,{},{})
}
//view a book
export const viewBookAPI =(id,reqHeader)=>{
    return commonAPI('GET',`${serverUrl}/api/viewBook/${id}`,{},reqHeader)
}

//add a book
export const AddABookAPI =(reqBody,reqHeader)=>{
    return commonAPI('POST',`${serverUrl}/api/addBook`,reqBody,reqHeader)
}
//update user 
export const UpateUserAPI =(reqBody,reqHeader)=>{
    return commonAPI('PUT',`${serverUrl}/api/updateuser`,reqBody,reqHeader)
}
// make payment 
export const MakePaymentAPI =(reqBody,reqHeader)=>{
    return commonAPI('PUT',`${serverUrl}/api/makePayment`,reqBody,reqHeader)
}

//admin get all books
export const getAllAdminBooksAPI =(reqHeader)=>{
    return commonAPI('GET',`${serverUrl}/api/getbooks`,{},reqHeader)
}
//admin get all users
export const getAllAdminUserAPI =(reqHeader)=>{
    return commonAPI('GET',`${serverUrl}/api/getusers`,{},reqHeader)
}
//approval book
export const approvalAPI =(reqBody,reqHeader)=>{
    return commonAPI('PUT',`${serverUrl}/api/bookapproval`,reqBody,reqHeader)
}
//reject book
export const rejectAPI =(reqBody,reqHeader)=>{
    return commonAPI('PUT',`${serverUrl}/api/bookreject`,reqBody,reqHeader)
}