const NestedChild =({props})=>{
    console.log(props);

    let {str, arr, obj, greet}=props
    return(
        <>
        <h1>This Is Nested Child</h1>
        <h2>{str}</h2>
        <h2>{obj.username} </h2>
        <button onClick={greet}>click</button>
        </>
    )
}
export default NestedChild;