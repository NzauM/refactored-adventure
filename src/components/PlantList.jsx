import React from "react";
import PlantCard from "./PlantCard";

function PlantList({plant_prop, onUpdatePlant, onDeletePlant}) {
  return (
    <ul className="cards">
      {plant_prop.map((plant) => (
         <PlantCard key={plant_prop.id} plant={plant}
         onUpdatePlant={onUpdatePlant}
         onDeletePlant={onDeletePlant}
         />
      ))}
    </ul>
  );
}

export default PlantList;
