import { portrait } from '../data/profile'

export default function Portrait() {
  if (!portrait.src) return null

  return <figure className="standing-portrait">
    <img src={portrait.src} alt={portrait.alt} width={800} height={1200} />
    <figcaption>Daniel Allison / London, Ontario</figcaption>
  </figure>
}
