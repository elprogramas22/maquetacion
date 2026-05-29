import "./App.css"
import Header from "./components/Header.jsx"
import Nav from "./components/Nav.jsx"
import Main from "./components/Main.jsx"
import Footer from "./components/Footer.jsx"

function App() {
  return (
    <div className="container">
      <Header />
      <div className="middle">
        <Nav />
        <Main />
      </div>
      <Footer />
    </div>
  )
}

export default App