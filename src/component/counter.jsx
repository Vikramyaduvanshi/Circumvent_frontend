import { useContext } from "react"
import { Countcontext } from "../context/Authcontext"

export function Counter(){

let {count, changecount}=useContext(Countcontext)

console.log(count, "count in count")

    return (
        <>
        
        <h1>This is counter</h1>


        <button onClick={()=>changecount()}>count</button>
        </>
    )
}