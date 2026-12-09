import { useState,useEffect } from "react"

function useFetch(url){
    // a custom hook to be used in sending fetch requests
    const[fetchedData, setFetchedData] = useState([])
    useEffect(()=>{
         fetch(url)
        .then(resp=>resp.json())
        .then(data=>setFetchedData(data))
    },[url])
   

    return({fetchedData,setFetchedData})
}
export default useFetch