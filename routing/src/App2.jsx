import { useState } from "react"

function App2(){
    const [value,setValue]=useState(0)
    let a=10
function inc(){
    setValue(value+1)
 
}
function dec(){
   setValue(value-1)
}
console.log(value)

    return(
       
<div>
     <center>App2
<h1>{value}</h1>
<button onClick={()=>{inc()}}>+</button><br></br><br></br>

<button onClick={()=>{dec()}}>-</button><br>
</br>

<Child/>
</center>
</div>


    )
}

export default App2

function Child(){
    const[color,setColor]=useState("orange")

    return(
        <div style={{backgroundColor:color}}>

            <br></br>
         
<button onClick={()=>{setColor("red")}}>red</button><br></br><br></br>
<button onClick={()=>{setColor("green")}}>green
</button><br></br><br></br>
<button onClick={()=>{setColor("blue")}}>blue</button>
        </div>
        
    )
}