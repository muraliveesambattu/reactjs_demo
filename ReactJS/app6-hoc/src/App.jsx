import ClickCounter from "./Components/ClickCounter"
import ClickCounterHOC from "./Components/ClickCounterHOC"
import HoverCounter from "./Components/HoverCounter"
import HoverCounterHOC from "./Components/HoverCounterHOC"

function App() {
  
  return (
   <>
   {/* <ClickCounter/> */}
    <ClickCounterHOC/>
   <hr />
    <HoverCounterHOC/>
   {/* <HoverCounter/> */}
   </>
  )
}

export default App
