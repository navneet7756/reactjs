const Child2 =(props)=>{

    console.log(props.data);
    let[data1,data2,data3]=props.data.data1

    return(
        <>
        <h1>Child2 Component</h1>
        </>
    )
}

export default Child2;