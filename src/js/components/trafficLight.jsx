

import React, { useState } from 'react';
import '../../styles/trafficLight.css';

const TrafficLight = () => {
  const [color, setColor] = useState("red");
  const [extraColor, setExtraColor] = useState(false);

  const cycleColor = () => {
    const colors = ["red", "yellow", "green"];
    if (extraColor) colors.push("purple");

    const currentIndex = colors.indexOf(color);
    const nextIndex = (currentIndex + 1) % colors.length;
    setColor(colors[nextIndex]);
  };

  return (
    <div className="container">
      <div className="stick"></div>
      <div className="traffic-light">
        
        <div 
          onClick={() => setColor("red")}
          className={"light red" + (color === "red" ? " glow" : "")}
        ></div>

        <div 
          onClick={() => setColor("yellow")}
          className={"light yellow" + (color === "yellow" ? " glow" : "")}
        ></div>

        <div 
          onClick={() => setColor("green")}
          className={"light green" + (color === "green" ? " glow" : "")}
        ></div>

        {extraColor && (
          <div 
            onClick={() => setColor("purple")}
            className={"light purple" + (color === "purple" ? " glow" : "")}
          ></div>
        )}
      </div>

      <div className="buttons-container d-flex flex-column justify-content-center align-items-center mt-5">
        <div><button className='btn btn-primary mb-2' onClick={cycleColor}>Alternar los colores</button></div>
        <div><button className='btn btn-info' onClick={() => setExtraColor(true)}>Añadir Luz Púrpura</button></div>
      </div>
    </div>
  );
};

export default TrafficLight; 