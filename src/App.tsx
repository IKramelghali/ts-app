import Greeting from "./component/Greeting";
import Counter from "./component/Counter";


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <h1><Greeting name="Ikram"  /></h1>
      <Counter/>
    </>
  )
}

export default App
