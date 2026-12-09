import { createContext, useState,useEffect} from "react";
import useFetch from "../hooks/useFetch";

export const PlantContext= createContext(null)

export function PlantProvider({children}){
    const [error, setError] = useState("")
    const{fetchedData:plants, setFetchedData:setPlants} = useFetch("https://plantsy-backend.vercel.app/plants")
    const{fetchedData: jokes, setFetchedData: setJokes} = useFetch("https://v2.jokeapi.dev/joke/Any?format=json")
    // const{fetchedData: plants, setFetchedData: setPlants} = useFetch("http://localhost:6001/plants")
    //  const [plants, setPlants] = useState([])
    // Create all the data you want to share, could be functions, stateVariable, statesetter functions
    const randomWord = "REACT APP"
    const PLANTS_URL = "https://plantsy-backend.vercel.app/plants"
    // useEffect(()=>{
    //   console.log(plants, "FETCHED DATA")
    // },[])
    //  useEffect(() => {
    //       fetch("http://localhost:6001/plants")
    //       .then((response) => response.json())
    //       .then((plants) => setPlants(plants))
    //   },[])
    
      async function handleAddPlant(newPlant){
        // utilize aysnc updates to add new plant to existing plants maintained in
        //state 
         try{
           const response = await fetch(PLANTS_URL,{
            method: "POST",
            headers: {
              "Content-Type" : "application/json"
            },
            body: JSON.stringify({
              name: newPlant.name,
              image: newPlant.image,
              price: newPlant.price
            })
    
           });
           //validate the response from the server as successful 
           if(!response.ok){
            throw new Error(`Request failed with status ${response.status}`)
           }
    
          //  const newPlant = await response.json()
           // update state reference for re-render 
           setPlants((currentPlants) => [...currentPlants,newPlant])
           setError("")
           return true;
        }catch(requestError){
            setError(`Unable to update plant %{requestError.message}`)
            return false;
        }
        // setPlants((currentPlants) => [...currentPlants,newPlant])
      }
    
      async function handleUpdatePlant(updatedPlant){
        try{
           const response = await fetch(`${PLANTS_URL}/${encodeURIComponent(updatedPlant.id)}`,{
            method: "PATCH",
            headers: {
              "Content-Type" : "application/json"
            },
            body: JSON.stringify({
              name: updatedPlant.name,
              image: updatedPlant.image,
              price: updatedPlant.price
            })
    
           });
           //validate the response from the server as successful 
           if(!response.ok){
            throw new Error(`Request failed with status ${response.status}`)
           }
    
           const savedPlant = await response.json()
           // update state reference for re-render 
           setPlants((currentPlants) => currentPlants.map((plant) => plant.id == savedPlant.id ? savedPlant : plant ))
           setError("")
           return true;
        }catch(requestError){
            setError(`Unable to update plant %{requestError.message}`)
            return false;
        }
      }
    async function handleDeletePlant(plantId){
    try{
       const response  = await fetch(`${PLANTS_URL}${encodeURIComponent(plantId)}`, {
        method: "DELETE"
       })

       if(!response.ok){
        throw new Error(`request failed with status ${response.status}`)
       }

       // update the state 
       setPlants((currentPlants) => currentPlants.filter((plant) => plant.id !== plantId) )
       setError("")
    } catch(requestError){
      setError(`unable to delete plant : ${requestError.message}`)
    }
  }

//   Pass that data to all the children that have been wrapped inside this context provider by using value 
  return(
    <PlantContext.Provider value={{handleDeletePlant, randomWord, plants, setPlants,handleAddPlant,handleUpdatePlant,error,setError}}>
        {children}
    </PlantContext.Provider>
  )
}

