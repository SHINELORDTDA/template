import { useParams } from 'react-router-dom'
import { getSite } from '../services/storage'
import { TEMPLATES } from '../data/templates'

export default function Site() {
    const { slug } = useParams()

    const saved = getSite(slug)

    if (!saved) {
        return <h2 style={{ padding: 40 }}>Site introuvable ❌</h2>
    }

    const template = TEMPLATES.find(t => t.id === saved.templateId)
    const Template = template.composant

    return <Template data={saved.data} />
}