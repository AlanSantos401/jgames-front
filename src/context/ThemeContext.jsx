import { createContext, useContext, useEffect, useState } from "react";


const ThemeContext = createContext()

export function  ThemeProvider({ children}) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)

    if(theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(current => current === 'dark' ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider 
    value={{theme, toggleTheme}}
    >
      {children}
    </ThemeContext.Provider>
  )

}

export const useTheme = () => useContext(ThemeContext)