import {Routes , Route} from 'react-router-dom'

import LandingPage from "./pages/LandingPage"
import SignUp from "./pages/SignUp"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Interviewprep from "./pages/Interviewprep"

const App = () => {
  return (
    <Routes>
      <Route path='' element={<LandingPage />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/login' element={<Login /> } />
      <Route path='/dashboard' element={<Dashboard /> } />
      <Route path='/interviewprep/:id' element={<Interviewprep />} />
    </Routes>
  )
}

export default App