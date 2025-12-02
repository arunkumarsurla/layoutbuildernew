// App.jsx
import { createContext, useState, useContext } from "react"
import "./App.css"

// --------------------------------------
// CONFIGURATION CONTEXT
// --------------------------------------
const ConfigurationContext = createContext()

const ConfigurationProvider = ({ children }) => {
  const [showContent, setShowContent] = useState(true)
  const [showLeftNavbar, setShowLeftNavbar] = useState(true)
  const [showRightNavbar, setShowRightNavbar] = useState(true)

  const value = {
    showContent,
    showLeftNavbar,
    showRightNavbar,
    onToggleShowContent: () => setShowContent(prev => !prev),
    onToggleShowLeftNavbar: () => setShowLeftNavbar(prev => !prev),
    onToggleShowRightNavbar: () => setShowRightNavbar(prev => !prev),
  }

  return (
    <ConfigurationContext.Provider value={value}>
      {children}
    </ConfigurationContext.Provider>
  )
}

// --------------------------------------
// HEADER
// --------------------------------------
const Header = () => (
  <header className="header-container">
    <h1 className="header-text">Header</h1>
  </header>
)

// --------------------------------------
// FOOTER
// --------------------------------------
const Footer = () => (
  <footer className="footer-container">
    <h1 className="footer-text">Footer</h1>
  </footer>
)

// --------------------------------------
// BODY
// --------------------------------------
const Body = () => {
  const { showContent, showLeftNavbar, showRightNavbar } =
    useContext(ConfigurationContext)

  return (
    <div className="body-container">
      {showLeftNavbar && (
        <aside className="left-navbar">
          <h1 className="body-header-text">Left Navbar Menu</h1>
          <ul className="list-items">
            {["Item 1", "Item 2", "Item 3", "Item 4"].map(item => (
              <li className="item" key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      )}

      {showContent && (
        <main className="content">
          <h1 className="body-header-text">Content</h1>
          <p className="content-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </main>
      )}

      {showRightNavbar && (
        <aside className="right-navbar">
          <h1 className="body-header-text">Right Navbar</h1>
          <div className="ad-box-container">
            <p className="ad-box">Ad 1</p>
            <p className="ad-box">Ad 2</p>
          </div>
        </aside>
      )}
    </div>
  )
}

// --------------------------------------
// CONFIGURATION CONTROLLER
// --------------------------------------
const ConfigurationController = () => {
  const {
    showContent,
    showLeftNavbar,
    showRightNavbar,
    onToggleShowContent,
    onToggleShowLeftNavbar,
    onToggleShowRightNavbar,
  } = useContext(ConfigurationContext)

  const options = [
    { id: "content", label: "Content", checked: showContent, toggle: onToggleShowContent },
    { id: "leftNavbar", label: "Left Navbar", checked: showLeftNavbar, toggle: onToggleShowLeftNavbar },
    { id: "rightNavbar", label: "Right Navbar", checked: showRightNavbar, toggle: onToggleShowRightNavbar },
  ]

  return (
    <div className="configuration-controls-container">
      <div className="responsive-controls-container">
        <h1 className="layout-heading">Layout</h1>

        <div className="checkbox-group">
          {options.map(option => (
            <label key={option.id} className="checkbox-container">
              <input
                type="checkbox"
                checked={option.checked}
                onChange={option.toggle}
              />
              <span className="label-text">{option.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

// --------------------------------------
// LAYOUT
// --------------------------------------
const Layout = () => (
  <div className="layout-container">
    <div className="responsive-container">
      <Header />
      <ConfigurationController />
      <Body />
      <Footer />
    </div>
  </div>
)

// --------------------------------------
// APP
// --------------------------------------
const App = () => (
  <ConfigurationProvider>
    <Layout />
  </ConfigurationProvider>
)

export default App
