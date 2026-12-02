import React, { useState,useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {
  const [plants, setPlants] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  // fetching is a side effect that needs to happen within the useEffect
  useEffect(() => {
      fetch("http://localhost:6001/plants")
      .then((response) => response.json())
      .then((plants) => setPlants(plants))
  },[])

  function handleAddPlant(newPlant){
    // utilize aysnc updates to add new plant to existing plants maintained in
    //state 
    setPlants((currentPlants) => [...currentPlants,newPlant])
  }

  const searchedPlant = plants.filter((plant) => plant.name.toLowerCase().includes(searchTerm.toLowerCase()))


  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant}/>
      <Search search_term={searchTerm} onSearchChange={setSearchTerm}/>
      <PlantList plant_prop={searchedPlant} />
    </main>
  );
}

export default PlantPage;
