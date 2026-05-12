//props are global and also immutable 
//props use share the data one component to another tipically from parent to child.

const Child1=(props)=>{
    console.log(props);
    return(
        <>
        <h1>Child Component</h1>
        <p>{props.prop1}</p>
        <p>{props.prop2.name}</p>
        <p>{props.prop3}</p>
        </>
    )
}

export default Child1