import './App.css'
import CookieClicker from './components/CookieClicker/CookieClicker'
import CatFacts from './components/CatFacts/CatFacts'
import Users from './components/Users/Users'
import {
  Cat,
  Cookie,
  PawPrint,
  Users as UsersIcon,
  UserRound,
  Mail,
  PlusCircle
} from "lucide-react";


function App() {


  return (
    <>

      <header>
        <div>
          <div><Cat size={32} /> <h1>Cat<span>Hub</span></h1></div>
          <div>React Components</div></div>
        <div><p>En liten samling av React-komponenter </p></div>
      </header>

      <section>
        <div className="heading">
          <h1>React components</h1>
          <p>Utforsk tre enkle React-komponenter. </p>
          <p>Klikk på kjekksen, les kattedata og legg til brukere.</p>
        </div>
        <div className="grid-2">
          <div className="cookie-clicker">
            <div className="section-heading">
              <Cookie size={32} color='#402403' fill='#F4A340' />
              <div>
                <h2>CookieClicker</h2>
                <p> Lag en knapp (kjeks) som gir poeng for hvert klikk.</p>
              </div>
            </div>
            <CookieClicker />
          </div>

          <div className="cat-facts">
            <div className="section-heading">
              <PawPrint size={32} color='#482B5D' fill='#482B5D' />
              <div>
                <h2>CatFacts</h2>
                <p> Henter og viser kattedata fra API</p>
              </div>
            </div>
            <CatFacts />
          </div>

        </div>

        <div className="cat-facts">
          <div className="section-heading">
            <UsersIcon size={32} color='#482B5D' fill='#482B5D' />
            <div>
              <h2>Users</h2>
              <p> Vis en liste med brukere og gi mulighet til å legge til nye brukere.</p>
            </div>
          </div>
          <Users />

        </div>

      </section>

    </>
  )
}

export default App
