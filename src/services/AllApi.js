import base_url from "./baseURL";
import commonApi from "./commonAPI";

export const addserviceapi=async(data)=>{
    return await commonApi(`${base_url}/addservices`,"POST",data)
}
export const getserviceapi=async()=>{
    return await commonApi(`${base_url}/getservices`,"GET")
}
export const deleteserviceapi=async(id)=>{
    return await commonApi(`${base_url}/deleteservices/${id}`,"DELETE")
}
export const updateserviceapi=async(id,data)=>{
    return await commonApi(`${base_url}/updateservices/${id}`,"PUT",data)
}