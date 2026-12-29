import { name } from '../data/profile'
import useTheme from '../hooks/useTheme'
import { useEffect, useRef, useState } from 'react'
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'

const links = { home: 'Home', about: 'About', workexperience: 'Experience', portfolio: 'Projects', skills: 'Skills', contact: 'Contact' }

export default function NavBar() {
  const [open, toggle] = useState(false)
  const [active, select] = useState('home')
  const [light, setLight] = useTheme()
  const menu = useRef(null)
  const navigation = useRef(null)
  useEffect(() => {
    if (open) navigation.current.querySelector("a").focus()
  }, [open])
  useEffect(() => {
    const update = () => {
      const current = Object.keys(links).filter(id => document.getElementById(id).getBoundingClientRect().top <= 160)
      select(window.innerHeight + window.scrollY >= document.body.scrollHeight - 2 ? 'contact' : current.pop() || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header onKeyDown={e => {
    if (open && e.key === 'Escape') {
      toggle(false)
      menu.current.focus()
    }
  }}>
    <a className="skip" href="#main">Skip to content</a>
    <div className="wrap bar">
      <a href="#home" className="brand" onClick={() => toggle(false)}><span>&lt;PS/&gt;</span> {name}</a>
      <nav ref={navigation} aria-label="Main" id="navigation" className={open ? 'open' : ''}>
        {Object.entries(links).map(([id, label]) =>
          <a key={id} aria-current={id === active ? 'location' : undefined} href={'#' + id} onClick={() => toggle(false)}>{label}</a>)}
      </nav>
      <button className="theme" aria-label={light ? 'Use dark theme' : 'Use light theme'} onClick={() => setLight(!light)}>{light ? <FiMoon/> : <FiSun/>}</button>
      <a className="btn resume" href={process.env.PUBLIC_URL + '/resume.pdf'} download="Pratik_Sahu_Resume.pdf"><FiDownload/> Resume</a>
      <button ref={menu} className="menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={() => toggle(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
    </div>
  </header>
}
