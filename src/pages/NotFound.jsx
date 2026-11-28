import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui.jsx'
export default function NotFound() {
  return <PageHero eyebrow="404" title="This page couldn't be found" lead="It may have moved. Try the homepage instead."><Link to="/" className="btn sky mt2">Go home</Link></PageHero>
}
