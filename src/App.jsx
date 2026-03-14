
import { createContext, useState } from 'react';
import './App.css'
import MapComponent from "./components/Map";


export const DataContext = createContext()

function App() {
  const [text, setText] = useState('')


  return (
    <DataContext.Provider value={{text, setText}}>
    <div className='full-page'>
      <div className="sidebar"> <h2> Side Bar </h2> 
        <div>
          
            {JSON.stringify(text)}
          
        </div>
      </div>
      <div className="map-contianer">
        <h1>My First Web GIS Application </h1>
        <MapComponent />
      </div>
    </div>
    </DataContext.Provider>
  )
}

export default App;