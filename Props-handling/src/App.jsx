import React from "react";
import Card from "./components/Card";
const App = () => {
  return (
    <div>
     <Card category = {"Featured"} name = {"Uzair"} description={"" || "visit me"} />
     <Card category = {"Most Selling"} name = {"Fahad"} description={"I am your fan" } />
    </div>
  );
};

export default App;
