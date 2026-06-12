import { BrowserRouter, Route, Routes, Link } from 'react-router-dom' // Ensure correct import package
import { BasicForm } from './BasicForm'
import { AdvanceForm } from './AdvanceForm'
import { MultiInputForm } from './MuliInputForm'
import { Users } from './Users'
import { ExpenseTrack } from './ExpenseTrack'
import { Home } from './movie/pages/Home'
import { MovieDetail } from './movie/pages/MovieDetail'
import { TimerUseEffectEvent } from './TimerUseEffectEvent'
import { AutoSaveForm } from './AutoSaveForm'
import { UseContex } from './theme-example/UseContex'
import { Navbar } from './auth-example/Navbar'


export const Header = () => {
  return (
    <BrowserRouter>
        {/* Navigation links must live outside <Routes> */}
        <nav>
            <Link to="/">Home</Link> | 
            <Link to="/advform">AdvanceForm</Link> | 
            <Link to="/mulform">MultiInputForm</Link> | 
            <Link to="/user/10">User</Link> | 
            <Link to="/ExpenseTrack"> Expense Track</Link> | 
            <Link to="/Home"> Movie</Link> |
            <Link to="/TimerUseEffectEvent"> Timer</Link> | 
            {/* <Link to="/autosave"> Auto save form</Link> |  */}
            <Link to="/UseContex"> Use Context</Link> | 
            <Link to="/Navbar"> Useontaxt NavBar</Link> | 
          
        </nav>

        {/* <Routes> only looks at URL paths to render components */}
        <Routes>
            <Route path="/" element={<BasicForm />} />
            <Route path="/advform" element={<AdvanceForm />} />
            <Route path="/mulform" element={<MultiInputForm />} />
            <Route path="/user/:10" element={<Users />} />
            <Route path="ExpenseTrack" element={<ExpenseTrack />} />
            <Route path="Home" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/TimerUseEffectEvent" element={<TimerUseEffectEvent />} />
            <Route path="/autosave" element={<AutoSaveForm />} />
            <Route path="/UseContex" element={<UseContex />} />
            <Route path="/Navbar" element={<Navbar />} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
    </BrowserRouter>
  )
}
