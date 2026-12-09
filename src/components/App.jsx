import React from "react";
import Header from "./Header";
import PlantPage from "./PlantPage";
import { PlantProvider } from "../context/PlantContext";
import { Routes, Route } from "react-router";
import PlantForm from "./PlantForm";
import PlantCard from "./PlantCard";

function App() {
  return (
    <div className="app">
        <Header />
        <Routes>
          <Route path="/home" element={<h1>Welcome Home</h1>}/>
          <Route path="/plants" element={ <PlantPage /> }>
             <Route path="/plants/:id" element={<PlantCard/>}/> 
          </Route>
          <Route path="/addplant" element={<PlantForm buttonText={"Add Plant"}/>}/>
        </Routes>
     
    </div>
  );
}

export default App;
