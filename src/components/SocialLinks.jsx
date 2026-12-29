import { profiles } from '../data/profile'

export default function SocialLinks() {
  return <div className="social">{profiles.map(([label, Icon, url]) =>
    <a key={label} title={label} href={url}><Icon aria-hidden="true"/><span className="sr-only">{label}</span></a>)}</div>
}
