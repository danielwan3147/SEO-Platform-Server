import './App.css'
import { Outlet, Link } from "react-router";


function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="app-title">SEO Tools</h1>
        <nav className="nav">
          <Link to="/instructions">Instructions</Link>
          <Link to="/on-page-checker">On-Page Checker</Link>
          <Link to="/technical-audit">Technical Audit</Link>
          <Link to="/keyword-research">Keyword Research</Link>
          <Link to="/content-creation">Content Creation</Link>
          <Link to="/prompt-generation">Prompt Generation</Link>
        </nav>
      </header>

      <main className="main">
      <Outlet />
      </main>
    </div>
  )
}

export default App
