import {useState} from "react"
import CallbackChild from "./ChildCallback"

const ParentCallback =()=>{
    const [data, setData]=useState("")

    function getData(value){
        console.log(value);
        setData(value)
    }
    return(
        <>
        <h1>Learn Callback in React{data} </h1>
        <CallbackChild getData={getData} />
        </>
    )
}
export default ParentCallback;