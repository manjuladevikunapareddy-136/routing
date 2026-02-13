import data from "../../data"
import { useParams } from "react-router-dom"
import "./SingleRecipe.css"
function SingleRecipe() {
    const queryParams=useParams()
    console.log(queryParams)
    const filterdReacipe=data.recipes.filter(item=>item.id==Number (queryParams.id))
    console.log(filterdReacipe)
    return (
        <div className="single_card">
            <h1 id="s_heading">{filterdReacipe[0].name}</h1>
            <img src={filterdReacipe[0].image} width={400} alt={filterdReacipe[0].name} id="s_img_card" />
        </div>
    )
   
    
}
export default SingleRecipe