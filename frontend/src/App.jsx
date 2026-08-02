import { RouterProvider } from "react-router"
import { router } from "./App.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"



// Feature based folder str 
function App() {
  
  return (
    <AuthProvider>   
      <RouterProvider router = {router} />
    </AuthProvider>
  )
}

export default App
