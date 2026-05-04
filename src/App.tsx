import { CssBaseline, ThemeProvider } from "@mui/material"
import theme from "./theme/Theme"
import AuthProvider from "./context/auth/AuthProvider"
import {RouterProvider} from "react-router-dom"
import Routes from "./routing/Routes"


function App() {


  return (
   <>
   <ThemeProvider theme={theme}>
    <CssBaseline/>
    <AuthProvider>
      <RouterProvider router={Routes}/>
    </AuthProvider>
   </ThemeProvider>
   </>
  )
}

export default App
