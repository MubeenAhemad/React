import './App.css'
import Counterapp from './Counterapp'
import Mobileapp from './Mobileapp'

function App() {
  let name = "Mubeen"
  let isActive = false

  return (
    <>
    <center>
      <h1>Hello this is my first message</h1>

      <h2>Sum of 5 and 5 is {5+5}</h2>

      <h1>Hello {name}</h1>

      <h1>
      {isActive ? "User is Active" : "User is not Active"}
      </h1>

      <Counterapp/>

      <Mobileapp/>
    </center>
    </>
  )
}

export default App
