import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Welcome to my react app</h1>
      <form className='form' centered="true">
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name"></input>
      </form>
    </div>
  )
}

export default App
