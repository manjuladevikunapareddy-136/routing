import { useEffect, useState } from "react"

const Child=()=>{
    const[count,setCount]=useState(0)
    const[bgcolor,setColor]=useState("green")

    useEffect(()=>{
        console.log("compnent did mount")

        return ()=>{
            console.log("component unmounted")
        }
    },[])

    
     useEffect(()=>{
        console.log("second use effect")
    },[count,bgcolor])

   

    function updating(){
       setColor("red")
       setCount(count+1)
    }

    return(
        <div style={{backgroundColor:bgcolor}}>Child
            <h2>this is child component</h2>
            <p>component life cycle</p>
             <h1>{count}</h1>
            <button onClick={updating}>Click</button>
           
            <p>state changes</p>
           

        </div>
        
    )
}
export default Child