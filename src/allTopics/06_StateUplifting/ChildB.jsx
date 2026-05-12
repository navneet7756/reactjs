const ChildB =({setCount})=>{
    return(
        <>
        <h1>I am Child B Component</h1>
        <button onClick={()=>setCount((prev) =>prev+1)}>increment</button>
        </>
    )
}
export default ChildB;