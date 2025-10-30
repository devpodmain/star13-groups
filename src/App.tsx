import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BoatelLogo from './assets/Estuary Dreamz BOATEL.jpeg'
// import BoatelLogo from './assets/Estuary Dreamz BOATEL.jpeg'
import DarshanLogo from './assets/Darshan Medical Centre.jpeg'
import DestinyLogo from './assets/Destiny DreamZ Villa.jpeg'
import star13Logo from './assets/star13-groups Logo.png'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="site" style={{ width: '100%'}}>
      <header className="navbar">
        <div className="container nav-inner">
          <div className="brand">
            <img src={star13Logo} style={{ height: '40px', width: '40px', borderRadius: '4px' }}/>
            <span>Star13-groups</span>
            </div>
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#businesses">Businesses</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="main">
        <section className="hero container" id="home">
          <h1 className="hero-title">Welcome to Star13-groups</h1>
          <p className="hero-sub">Four Businesses, One Vision</p>
        </section>

        <section className="cards container" id="businesses">
          <article className="card">
            <div className="icon icon-a" aria-hidden>
              <img src={BoatelLogo} style={{ height: '100%', width: '100%', borderRadius: '8px' }}/>
            </div>
            <h3 className="card-title">Estuary Dreamz BOATEL</h3>
            <p className="card-desc">Puducherry's premier sea-view unique hotel.</p>
            <a  className="btn btn-a" href="https://hotel-management-system-frontend-seven.vercel.app" target="_blank" rel="noopener noreferrer">Visit </a>
          </article>

          <article className="card">
            <div className="icon icon-b" aria-hidden>
              <img src={DarshanLogo} style={{ height: '140px', width: '140px', borderRadius: '8px' }}/>
            </div>
            <h3 className="card-title">Darshan Medical Centre</h3>
            <p className="card-desc">One of the Best medical centre in city</p>
            <button className="btn btn-b">Visit </button>
          </article>

          <article className="card">
            <div className="icon icon-c" aria-hidden>              
              <img src={DestinyLogo} style={{ height: '100%', width: '100%', borderRadius: '8px' }}/>
            </div>
            <h3 className="card-title">Destiny DreamZ <br/> Villa</h3>
            <p className="card-desc">A place where you can be at peace</p>
            <button className="btn btn-c">Visit </button>
          </article>

          <article className="card">
            <div className="icon icon-d" aria-hidden>              
              <img src={BoatelLogo} style={{ height: '100%', width: '100%', borderRadius: '8px' }}/>
            </div>
            <h3 className="card-title">D</h3>
            <p className="card-desc">Brief description of Business D</p>
            <button className="btn btn-d">Visit </button>
          </article>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>© 2025 Star13-groups. all rights reserved</div>
            <a href="#" aria-label="Facebook">Privacy Policy</a>
          <div className="socials">
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Twitter">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
