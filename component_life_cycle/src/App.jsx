// import { useState } from "react"
// import Child from "./Child"
// function App(){
//   const [status,setStatus]=useState(true)
//   return(
//     <div>
//       <h1>Parent</h1>
//       <button onClick={()=>setStatus(false)}>Click</button>
//       <h3>{status && <Child />}</h3>
//     </div>
//   )



// }
// export default App
import { useState, useEffect } from "react"

const App = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    async function apicalling() {
      let api = await fetch("https://fakestoreapi.com/products")
      let response = await api.json()
      console.log(response)
      setData(response)
    }

    apicalling() 
  }, [])   
  console.log(data,"data")   
  
  if(data.length==0){
    return <h1>data is loading</h1>
  }

return <div>
 {data.map((item)=>{
  return(
    <div>
      <h2>{item.title}</h2>
    </div>
  )
 })}
  </div>
}

export default App

