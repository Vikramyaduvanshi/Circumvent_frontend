import { createContext, useContext, useState } from "react";


export let Themecontext= createContext()
// export let countcontext=useContext()


export function Themeprovider({children}){
let [theme, changetheme]=useState("white")
let [count,setcount]=useState(0)

function changeth(){
changetheme((pre)=>pre=="white"?"dark":"white")

}

function changecount(){
setcount((pre)=> pre+1)

}



    return (
    <Themecontext.Provider value={{theme,changeth,count, changecount}}>
         {children}
    </Themecontext.Provider>
    )
}