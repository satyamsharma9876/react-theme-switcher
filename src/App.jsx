import { ThemeProvider } from "./Context/theme"
import { useEffect, useState } from 'react'
import './App.css'
import ThemeBtn from './Components/Themebtn'
import Card from './Components/Card'
function App() {
  //const [count, setCount] = useState(0)// no need in this project
  const [themeMode, setThemeMode] =useState("light")

  const lightTheme =() =>{
     setThemeMode("light")
  }

  const darkTheme =() =>{
     setThemeMode("dark")
  }
// actual change in theme
   useEffect(() => {
    document.querySelector('html').classList.remove("light","dark")//Agar light ya dark class pehle se lagi hai to hata do.
    document.querySelector('html').classList.add(themeMode)//Current theme add karo.
   }, [themeMode])// b/c when themMode changes i want useEffect run again
  return (
  <ThemeProvider value ={{themeMode, lightTheme, darkTheme}}>
   <div className="flex flex-wrap min-h-screen items-center">
     <div className="w-full">
        <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
          <ThemeBtn/>
        </div>

        <div className="w-full max-w-sm mx-auto">
          <Card/>
        </div>
      </div>
    </div>
  </ThemeProvider>    
  )
}

export default App
