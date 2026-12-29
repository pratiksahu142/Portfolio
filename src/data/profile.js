import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { FiMail, FiBriefcase, FiCpu, FiDatabase, FiZap } from 'react-icons/fi'

export const email = 'pratikrajendrasahu@gmail.com'
export const profiles = [
  ['LinkedIn', FaLinkedin, 'https://www.linkedin.com/in/pratik-sahu-051752116'],
  ['GitHub', FaGithub, 'https://github.com/pratiksahu142'],
  ['LeetCode', SiLeetcode, 'https://leetcode.com/pratiksahu142/'],
  ['Email', FiMail, 'mailto:' + email]
]

export const name = 'Pratik Sahu'
export const location = 'Seattle, WA'
export const summary = 'I build distributed systems, AI agents, and machine learning infrastructure that help Amazon sellers grow their businesses.'

export const metrics = [
  [FiBriefcase, '6+', 'Years in engineering'],
  [FiZap, '16×', 'Faster data retrieval'],
  [FiDatabase, '10M+', 'Records processed'],
  [FiCpu, '85%', 'Less time to launch ML features']
]

export const bio = [
  "I’ve spent more than six years building backend systems, from real-time banking services to machine learning infrastructure. At Amazon, I work on AI agents that help sellers grow their businesses. I design how those agents coordinate tasks, evaluate model responses and retrieve the data they need.",
  "I’m especially interested in what happens when a system reaches production. At Amazon, I redesigned a data retrieval path with DynamoDB, cutting response time from eight seconds to half a second. Earlier, I worked on credit card services at Barclays, transaction screening at Commonwealth Bank and trade notifications at Morgan Stanley."
]

export const education = [
  "M.S. in Computer Science · August 2024",
  "Northeastern University, Khoury College of Computer Sciences · Boston, MA",
  "Coursework included scalable distributed systems, algorithms, database management systems and programming design paradigms."
]
