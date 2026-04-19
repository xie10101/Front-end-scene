import { Outlet, Link } from 'react-router-dom'
import './App.css'

interface NavLink {
  path: string
  label: string
}

const navLinks: NavLink[] = [
  { path: '/', label: 'Images Upload' },
  { path: '/tabs', label: 'Tabs' },
  { path: '/card', label: 'Card' },
  { path: '/modal', label: 'Modal' },
  {path:"/Test",label:"Test"},
  {path:"/VirtrulList",label:"VirtrulList"},
  {path:"/fileLoad",label:"fileLoad"},
  {path:"/ImgPreview",label:"imgpreview"},
  {path:"/CacheLog", label:"cachelog" },
  {path:"/HookForm",label:"HookForm"}
]

function App(): JSX.Element {
  return (
    <div className="App">
      <nav style={{
        padding: '1rem',
        borderBottom: '1px solid #eee',
        marginBottom: '2rem',
        backgroundColor: '#f5f5f5',
      }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                display: 'inline-block',
                marginRight: '1.5rem',
                padding: '0.5rem 1rem',
                textDecoration: 'none',
                color: '#0066cc',
                borderRadius: '4px',
                transition: 'background-color 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e6f2ff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
      <main style={{ padding: '1rem', maxWidth: '1200px', margin: '0 auto' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default App
