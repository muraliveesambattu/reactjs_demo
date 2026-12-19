import ClickCounter from "./Components/ClickCounter"
import ClickCounterRP from "./Components/ClickCounterRP"
import HoverCounter from "./Components/HoverCounter"
import HoverCounterRP from "./Components/HoverCounterRP"

function App() {
  return (
    <>
      <h2>Welcome to render props !!</h2>
      {/* <Parent/> */}

      {/* <ClickCounter />
      <hr />
      <HoverCounter /> */}

      <ClickCounterRP />
      <hr />
      <HoverCounterRP />
    </>
  )
}

export default App
