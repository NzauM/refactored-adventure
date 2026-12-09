import React from "react";
import PlantCard from "./PlantCard";
import { useContext } from "react";
import { PlantContext } from "../context/PlantContext";
import { Link } from "react-router";

function PlantList({plant_prop}) {
   const {plants,setPlants, handleAddPlant,handleDeletePlant,handleUpdatePlant} = useContext(PlantContext)
  return (
    <ol >
      {plants.map((plant) => (
        <Link to={`/plants/${plant.id}`}>
        <li style={{display: "block"}} key={plant.id}>{plant.name}</li>
        </Link> 
        
        //  <PlantCard key={plant.id} plant={plant}
        //  onUpdatePlant={handleUpdatePlant}
        //  onDeletePlant={handleDeletePlant}
        //  />
      ))}
    </ol>
  );
}

export default PlantList;
