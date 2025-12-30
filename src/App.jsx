import {useState} from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Articles from './components/Articles'

export default function App() {

  const [open, setOpen] = useState(false)

  function toggle() {
    setOpen(prev => !prev)
  }

  return (
    <main className="overflow-hidden relative">
      <Header open={open} toggle={toggle} />
      <Hero />
      <Articles />
    </main>
  )
}

