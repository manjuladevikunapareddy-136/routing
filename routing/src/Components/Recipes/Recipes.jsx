import { useNavigate } from "react-router-dom";
import data from "../../data";
import "./Recipes.css"
function Recipes() {
    const nav=useNavigate()
  return (
    <div id="app">
      {data.recipes.map((value, index) => {
        return (
          
          <div className="recipe-card" key={index} onClick={()=>{nav(`${value.id}`)}}>
           
            <img
              className="card-img"
              src={value.image}
              alt={value.name}
              width={200}
            />
              <h1 className="title">
              {value.name} - {index}
            </h1>
          </div>
        );
      })}
    </div>
  );
}

export default Recipes;