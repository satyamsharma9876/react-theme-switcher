import { createContext, useContext } from "react"

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => {},
    lightTheme: ()=>{},// we here didnt talked @ functionality, functionality will be in App.jsx
                       // onlt kya kya mehods h and kya values h vhi yha discuss hua h
})


export const ThemeProvider = ThemeContext.Provider

export default function useTheme(){// yha pe hmne 1 hi fille k undar dono kaam kr dia and useTheme hook v bana liya
    return useContext(ThemeContext)
}// so ab is useTheme ke andar ThemeContext ka pura context ya content jo uper likh ah sb aagya




