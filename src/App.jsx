import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


// Component adalah potongan user Interface buat membangun sebuah tampilan aplikasi
function App() {
  const [count, setCount] = useState(0)
//props = properti
  function Heading({isi, subtitle}){
  return(
    <div style={{textAlign: "left"}}>
      <h1>{isi}</h1>
      <p>{subtitle}</p>
    </div>
  );
}
  return (
    <>
    <h1>tes</h1>
    <h1>tes</h1>
    <Heading isi="ini heading di react" subtitle="Raect dan vite" />
    <Heading isi="apapun itu yasudahlah" subtitle="mimpi"/>
    <Heading isi="sigma" subtitle="women" />

    </>
    // <>
    //   <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p>
    // </>
  )
}

export default App
