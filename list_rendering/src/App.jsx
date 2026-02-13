import data from "./list_rendering";
import "./App.css";

function App() {
  return (
    <div className="grid-container">
      {data.map((value, index) => (
        <div className="card" key={index}>
          <img src={value.image} alt={value.title} className="card-img" />
          <h1 className="card-title">{value.title}</h1>
        </div>
      ))}
    </div>
  );
}

export default App;

