const Child3=({prop1,prop2:{name},prop3})=>{
    // console.log(prop);

    return(
        <>
        <h1>Child 3 Component</h1>
        <h2>
            {prop1} {name}
        </h2>
        <h3>
            {prop3}
        </h3>
        </>
    )
}
export default Child3;
