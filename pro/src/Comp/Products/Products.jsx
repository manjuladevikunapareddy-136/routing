// import "./Products.css"
// import { useState, useEffect } from "react";
// import "./Products.css"; // create this CSS file

// const Products = () => {
//   const [data, setData] = useState([]);
//   const [cats, setCats] = useState([]);
//   const [filterData, setFilterData] = useState([]);

//   useEffect(() => {
//     async function apicalling() {
//       let res1 = await fetch("https://fakestoreapi.com/products");
//       let res2 = await res1.json();

//       setData(res2);

//       let Productscat = [...new Set(res2.map((item) => item.category))];
//       setCats(Productscat);
//     }

//     apicalling();
//   }, []);

//   function filterCatFunHandler(c) {
//     let filterdDataCatWise = data.filter((item) => item.category === c);
//     setFilterData(filterdDataCatWise);
//   }

//   return (
//     <div className="products-container">
//       <div className="categories">
//         <button onClick={() => filterCatFunHandler("All")}>All</button>
//         {cats.map((c) => (
//           <button
//             onClick={() => filterCatFunHandler(c)}
//             key={c}
//             className="cat-btn"
//           >
//             {c}
//           </button>
//         ))}
//       </div>

//       <div className="cards">
//         {filterData.map((value) => (
//           <div className="card" key={value.id}>
//             <img src={value.image} alt={value.title} />
//             <h3>{value.title}</h3>
//             <p>${value.price}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;
import "./Products.css"
import { useState, useEffect } from "react";

const Products = () => {
  const [data, setData] = useState([]);
  const [cats, setCats] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(true);   // ✅ loading state

  useEffect(() => {
    async function apicalling() {
      setLoading(true);  // start loading

      let res1 = await fetch("https://fakestoreapi.com/products");
      let res2 = await res1.json();

      setData(res2);
      setFilterData(res2);
      setCats([...new Set(res2.map((item) => item.category))]);

      setLoading(false);  // stop loading
    }

    apicalling();
  }, []);

  function filterCatFunHandler(c) {
    if (c === "All") {
      setFilterData(data);
    } else {
      let filterdDataCatWise = data.filter(
        (item) => item.category === c
      );
      setFilterData(filterdDataCatWise);
    }
  }

  return (
    <div className="products-container">
      <div className="categories">
        <button onClick={() => filterCatFunHandler("All")} className="cat-btn">
          All
        </button>

        {cats.map((c) => (
          <button
            onClick={() => filterCatFunHandler(c)}
            key={c}
            className="cat-btn"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="cards">
        {loading ? (
          <h2>Loading...</h2>   // ✅ loading message
        ) : filterData.length === 0 ? (
          <h2>Items Not Found</h2>  // ✅ if empty
        ) : (
          filterData.map((value) => (
            <div className="card" key={value.id}>
              <img src={value.image} alt={value.title} />
              <h3>{value.title}</h3>
              <p>${value.price}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Products;

