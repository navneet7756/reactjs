import NestedChild from "./NestedChild";

const Child =(props)=>{
    console.log(props);
    return(
        <>
        <h1>This is Child</h1>
        <NestedChild props={props} />
        </>
    )

}
export default Child;