import { useContext } from "react"
import { Themecontext } from "../context/Authcontext"

export function Theme(){

let {theme, changeth}=useContext(Themecontext)

console.log("theme in theme ", theme)



    return (
<>

<h1>this is theme component</h1>

<div style={{height:"200px", width:"300px" , border:"1px solid red", backgroundColor:theme=="white"?"white":"black"}}>

</div>

<button onClick={()=> changeth() }>changetheme</button>


</>

    )
}