//! React way

import { createRoot } from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")).render(<App />);

// <></> -----> It is known as fragments  jsx------->javaScript XML
// `Features of react:- 
// Component bAsed Architecture
// Declarative syntax
// JSX(Javascript XML)
// `
// `HTML:
// case insensitive
// parent element is not medatory
// it has unpaired tag(<br> <hr>)
// it has pre defined tag
// XML
// it is case sensitive
// parent element is mandatory for multiple element
// it has required paired tag(<br></br> or <br/>)
// it has user defined tag`

// //! Types of Component
// // i)Class Based component:---- Js classes
// `statefull coponent
// it has no hooks
// Life cycle methods
// It has this keywords`
// // ii)Function based component -------> Js function
// `stateless component
// It has hooks to make it class based component
// No life cycle methods
// no this keywords`




//! Javascript way
// const divTag=document.getElementById("root")
// const h1tag=document.createElement("h1")
// h1tag.textContent="Hello react! using js way"
// divTag.append(h1tag);

