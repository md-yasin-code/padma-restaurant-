import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'

const App = lazy(() => import('./App'))
const Admin = lazy(() => import('./Admin'))
const Root = window.location.pathname.startsWith('/admin') ? Admin : App

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="page-loading" role="status">Loading Padma Restaurant…</div>}>
      <Root />
    </Suspense>
  </React.StrictMode>,
)
