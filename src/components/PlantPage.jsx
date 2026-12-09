import React, { useState,useEffect,useContext } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";
import PlantForm from "./PlantForm";
import { PlantContext } from "../context/PlantContext";
import { Outlet } from "react-router";

function PlantPage() {
  // const [plants, setPlants] = useState([])
  // const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const {plants,setPlants,error,setError} = useContext(PlantContext)

  // fetching is a side effect that needs to happen within the useEffect
  // useEffect(() => {
  //     fetch("http://localhost:6001/plants")
  //     .then((response) => response.json())
  //     .then((plants) => setPlants(plants))
  // },[])

  // function handleAddPlant(newPlant){
  //   // utilize aysnc updates to add new plant to existing plants maintained in
  //   //state 
  //   setPlants((currentPlants) => [...currentPlants,newPlant])
  // }

  // async function handleUpdatePlant(updatedPlant){
  //   try{
  //      const response = await fetch(`http://localhost:6001/plants/${encodeURIComponent(updatedPlant.id)}`,{
  //       method: "PATCH",
  //       headers: {
  //         "Content-Type" : "application/json"
  //       },
  //       body: JSON.stringify({
  //         name: updatedPlant.name,
  //         image: updatedPlant.image,
  //         price: updatedPlant.price
  //       })

  //      });
  //      //validate the response from the server as successful 
  //      if(!response.ok){
  //       throw new Error(`Request failed with status ${response.status}`)
  //      }

  //      const savedPlant = await response.json()
  //      // update state reference for re-render 
  //      setPlants((currentPlants) => currentPlants.map((plant) => plant.id == savedPlant.id ? savedPlant : plant ))
  //      setError("")
  //      return true;
  //   }catch(requestError){
  //       setError(`Unable to update plant %{requestError.message}`)
  //       return false;
  //   }
  // }

  // async function handleDeletePlant(plantId){
  //   try{
  //      const response  = await fetch(`http://localhost:6001/plants/${encodeURIComponent(plantId)}`, {
  //       method: "DELETE"
  //      })

  //      if(!response.ok){
  //       throw new Error(`request failed with status ${response.status}`)
  //      }

  //      // update the state 
  //      setPlants((currentPlants) => currentPlants.filter((plant) => plant.id !== plantId) )
  //      setError("")
  //   } catch(requestError){
  //     setError(`unable to delete plant : ${requestError.message}`)
  //   }
  // }



  const searchedPlant = plants.filter((plant) => plant.name.toLowerCase().includes(searchTerm.toLowerCase()))


  return (
    <main>
      {/* <PlantForm buttonText={"Add Plant"}/> */}
      {/* <NewPlantForm onAddPlant={handleAddPlant}/> */}
      <Search search_term={searchTerm} onSearchChange={setSearchTerm}/>
      {/* conditional render of an error message on update or delete */}
      {error && <p>{error}</p>}
      <PlantList plant_prop={searchedPlant}
      //  onUpdatePlant={handleUpdatePlant}
      />
      <Outlet/>
    </main>
  );
}

export default PlantPage;
