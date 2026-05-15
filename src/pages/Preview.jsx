import { useParams, useNavigate } from 'react-router-dom'
import { loadSite } from '../services/storage'
import { TEMPLATES } from '../data/templates'

export default function Preview() {
    const { id } = useParams()
    const navigate = useNavigate()

    const saved = loadSite(id)

    if (!saved) return (
        <div style={{ padding: 40, textAlign: 'center', fontFamily: 'sans-serif' }}>
            <h2>Site introuvable</h2>
            <p style={{ color: '#888' }}>Le site « {id} » n'existe pas ou a été supprimé.</p>
            <button
                onClick={() => navigate('/')}
                style={{
                    marginTop: 16,
                    padding: '10px 24px',
                    background: '#111',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    cursor: 'pointer',
                    fontWeight: 600,
                }}
            >
                ← Retour à l'accueil
            </button>
        </div>
    )

    const template = TEMPLATES.find(t => t.id === saved.templateId)

    if (!template) return (
        <div style={{ padding: 40, textAlign: 'center' }}>
            <h2>Template introuvable</h2>
            <button onClick={() => navigate('/')}>← Retour</button>
        </div>
    )

    const Template = template.composant

    return (
        <div style={{ position: 'relative' }}>

            {/* ── Barre flottante ── */}
            <div style={{
                position: 'fixed',
                top: 0, left: 0, right: 0,
                zIndex: 999,
                background: 'rgba(17,17,17,0.92)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 20px',
                gap: 12,
            }}>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        background: 'rgba(255,255,255,0.12)',
                        color: '#fff',
                        border: 'none',
                        padding: '7px 14px',
                        borderRadius: 7,
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 600,
                    }}
                >
                    ← Accueil
                </button>

                <span style={{ color: '#aaa', fontSize: 12 }}>
                    🔗 /site/{id}
                </span>

                <button
                    onClick={() => navigate(`/editor/${saved.templateId}`)}
                    style={{
                        background: '#e63946',
                        color: '#fff',
                        border: 'none',
                        padding: '7px 16px',
                        borderRadius: 7,
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 700,
                    }}
                >
                    ✏️ Modifier
                </button>
            </div>

            {/* Espace sous la barre */}
            <div style={{ height: 48 }} />

            {/* ── Template rendu ── */}
            <Template data={saved.data} />
        </div>
    )
}