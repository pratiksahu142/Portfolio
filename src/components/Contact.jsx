import { FiArrowUp, FiSend } from 'react-icons/fi'
import { email, name } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Contact() {
  return <>
    <section id="contact" className="split">
      <div>
        <h2>Let’s connect</h2>
        <p>I’d love to hear how you’re tackling challenges in distributed systems, AI, or ML infrastructure.</p>
        <a className="email" href={'mailto:' + email}>{email}</a>
        <SocialLinks/>
      </div>
      <form action="https://getform.io/f/549eaf09-c499-4861-8396-23e0be7fe302" method="POST">
        <label>Name<input name="name" autoComplete="name" required/></label>
        <label>Email<input name="email" type="email" autoComplete="email" required/></label>
        <label>Message<textarea rows="4" name="message" required/></label>
        <button className="btn primary">Send message <FiSend/></button>
      </form>
    </section>
    <footer>© {new Date().getFullYear()} {name} <a href="#home">Back to top <FiArrowUp/></a></footer>
  </>
}
