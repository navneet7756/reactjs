// import ClassBased from "./allTopics/01_Types-of-components/ClassBased";
// import FunctionBased from "./allTopics/01_Types-of-components/FunctionBased";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"
import Heart from "./allTopics/02_States/Heart";
import ToggleComponent from "./allTopics/02_States/Toggle";
import CounterFBC from "./allTopics/02_States/CounterFBC";
import StatesInCBC from "./allTopics/02_States/StatesInCBC";
import Parent1 from "./allTopics/03_props/Parent1";
import DrillingParent from "./allTopics/04_PropsDrilling/DrillingParent";
import ParentCallback from "./allTopics/05_callback/ParentCallback";
import UpliftingParent from "./allTopics/06_StateUplifting/UpliftingParent";
import UserLists from "./allTopics/07_Lists/UserList";

const App = () => {

    const username="John Doe"
    function greet(){
        return "Welcome"
    }

    return(
        <>
            
             {/* <FunctionBased /> */}
             {/* <ClassBased /> */}
            {/* <Navbar/> */}

            <h1>I am App Component(Parent)</h1>
            {/* <Footer /> */}


            {/* <Heart /> */}
            {/* <ToggleComponent/> */}

            {/* <CounterFBC /> */}

            {/* <StatesInCBC /> */}

            {/* <Parent1 /> */}

            {/* <DrillingParent/> */}

            {/* <ParentCallback /> */}

            {/* <UpliftingParent /> */}

            <UserLists />


        </>
    )
}


export default App