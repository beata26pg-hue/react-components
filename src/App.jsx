import './App.css'
import CookieClicker from './components/CookieClicker/CookieClicker'
import CatFacts from './components/CatFacts/CatFacts'
import Users from './components/Users/Users'
import {
  Cat,
  Cookie,
  PawPrint,
  Users as UsersIcon,
} from "lucide-react";


function App() {
  return (
    <>

      <header>
        <div className='logo'><Cat size={40} /> <h1>Cat<span>Hub</span></h1></div>
        <div className='header-text'>
          <h2>React Components</h2>
          <p>En liten samling av React-komponenter </p>
        </div>
      </header>

      <section>
        <div className="heading">
          <h1>
            React <span className="highlight">components</span>
          </h1>
          <p>Utforsk tre enkle React-komponenter.
            Klikk på kjekksen, les kattedata og legg til brukere.</p>
        </div>
        <div className="grid-2">
          <div className="cookie-clicker box-shadow">
            <div className="section-heading">
              <Cookie size={40} color='#402403' fill='#F4A340' />
              <div>
                <h2>CookieClicker</h2>
                <p> Klikk på kjekksen for å samle poeng!</p>
              </div>
            </div>
            <CookieClicker />
          </div>

          <div className="cat-facts box-shadow">
            <div className="section-heading">
              <PawPrint size={40} color='#482B5D' fill='#482B5D' />
              <div>
                <h2>CatFacts</h2>
                <p>Siste nytt fra katteverden</p>
              </div>
            </div>
            <CatFacts />
          </div>

        </div>

        <div className="users box-shadow">
          <div className="section-heading">
            <UsersIcon size={50} color='#482B5D' fill='#482B5D' />
            <div>
              <h2>Katteeiere</h2>
              <p>Registrer deg som katteeier for å motta nyeste CatFats på e-post.</p>
            </div>
          </div>
          <Users />

        </div>

      </section>

    </>
  )
}

export default App
