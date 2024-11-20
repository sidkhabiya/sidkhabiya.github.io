import './App.css'
import Navbar from './components/navbar'

function App() {

  return (
    <>
      <div className='grid'>
        <header className='leftPanel'>
          <div>
            <h1>Name</h1>
            <p className="read-the-docs">
              Software engineer and maker at heart.
            </p>
            <Navbar />
          </div>
        </header>
        <main className='rightPanel'>
          <p>HELLO</p>
        </main>
      </div>
    </>
  )
}

export default App
