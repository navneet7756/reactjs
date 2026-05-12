import { useState } from "react";

const ToggleComponent = () => {
  const [toggle, setToggle] = useState(false);

  const[data,setdata]=useState("Hello World")

  const updateToggle = () => {
    setToggle((prev) => !prev);
  };
  
  return (
    <>
       <h1>{data}</h1>
      <button onClick={()=>setData("Byee World")}>Change</button>

      <hr/>
      <button onClick={updateToggle}>Toggle me</button>
      {toggle && <h1>toogle Example</h1>}
    </>
  );
};

export default ToggleComponent;