// import data from "./data.jsx"
// function App(){
//   console.log(data.recipes)
//   return(
//     <div id="app">
//       {data.recipes.map((value,index)=>{
//         return(
//          <div className="recipe-card">
//           <h1 className="title">{value.name}-{index}</h1>
//           <img className="car-img" src={value.image} alt={value.name} width={200}/>
//           </div>
//         )
//       })}
      
//     </div>
//   )
// }
// export default App
import data from "./data.jsx";
import "./App.css";

function App() {
  return (
    <div id="app">
      {data.recipes.map((value, index) => {
        return (
          
          <div className="recipe-card" key={index}>
           
            <img
              className="card-img"
              src={value.image}
              alt={value.name}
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

export default App;
