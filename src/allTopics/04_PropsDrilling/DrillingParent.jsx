import Child from "./Child"

const DrillingParent =()=>{
    
    let str="Hello World"
    let arr=[10,20]
    let obj={username:"John Doe"}
    let greet=()=>setData("Welcome");
    return(
        <>
        <h1>Learn Props Drilling</h1>

        <Child str={str} arr={arr} obj={obj} greet={greet} />
        </>
    )
}
export default DrillingParent