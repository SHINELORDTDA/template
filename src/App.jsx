import { useState } from 'react'
import { TEMPLATES } from './data/templates'

// Grouper les templates par catégorie
function groupByCategorie(templates) {
  return templates.reduce((acc, t) => {
    if (!acc[t.categorie]) acc[t.categorie] = []
    acc[t.categorie].push(t)
    return acc
  }, {})
}

const ICONES = {
  'Restaurant': '🍽️',
  'Alimentation': '🌿',
  'Boutique': '👗',
  'Shopping': '🛍️',
  'Supermarché': '🏪',
}

function App() {
  const [page, setPage] = useState('categories') // 'categories' | 'liste' | 'apercu'
  const [categorieActive, setCategorieActive] = useState(null)
  const [templateActif, setTemplateActif] = useState(null)

  const groupes = groupByCategorie(TEMPLATES)
  const categories = Object.keys(groupes)

  const ouvrirCategorie = (cat) => {
    setCategorieActive(cat)
    setPage('liste')
  }

  const ouvrirApercu = (template) => {
    setTemplateActif(template)
    setPage('apercu')
  }

  const retour = () => {
    if (page === 'apercu') setPage('liste')
    else if (page === 'liste') setPage('categories')
  }

  const Template = templateActif?.composant

  // ── APERÇU PLEIN ÉCRAN ──
  if (page === 'apercu') {
    return (
        <div style={{
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          background: 'white',
          display: 'flex',
          flexDirection: 'column'
        }}>

          {/* Barre du haut */}
          <div style={{
            padding: '12px 32px',
            borderBottom: '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            flexShrink: 0
          }}>
            <button
                onClick={retour}
                style={{
                  background: '#f4f1ec',
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 16px',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 600,
                }}
            >
              ← Retour
            </button>

            <span style={{ color: '#6b6b6b', fontSize: 13 }}>
          {ICONES[templateActif?.categorie]} {templateActif?.categorie} —{' '}
              <strong>{templateActif?.nom}</strong>
        </span>
          </div>

          {/* Template plein écran */}
          <div style={{
            flex: 1,
            overflow: 'auto',
            width: '100%'
          }}>
            {Template ? (
                <Template data={templateActif.mockData} />
            ) : (
                <div style={{ textAlign: 'center', padding: '120px 20px' }}>
                  <h2 style={{ fontSize: 28, margin: 0 }}>
                    Template en construction
                  </h2>
                </div>
            )}
          </div>
        </div>
    )
  }

  // ── LISTE DES TEMPLATES D'UNE CATÉGORIE ──
  if (page === 'liste') {
    const templatesDeCat = groupes[categorieActive] || []
    return (
        <div style={{ minHeight: '100vh', background: '#f4f1ec' }}>
          <div style={{ padding: '40px 32px', maxWidth: 1180, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
              <button onClick={retour} style={{
                background: 'white', border: '1px solid #d7d0c5', borderRadius: 8,
                padding: '8px 16px', cursor: 'pointer', fontSize: 14, fontWeight: 600,
              }}>
                ← Catégories
              </button>
              <div>
                <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700 }}>
                  {ICONES[categorieActive]} {categorieActive}
                </h1>
                <p style={{ margin: '4px 0 0', color: '#6b6b6b', fontSize: 14 }}>
                  {templatesDeCat.length} style{templatesDeCat.length > 1 ? 's' : ''} disponible{templatesDeCat.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
              {templatesDeCat.map(template => (
                  <div key={template.id} style={{
                    borderRadius: 18, overflow: 'hidden', background: 'white',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                    border: '1px solid #e5e7eb',
                    display: 'flex', flexDirection: 'column',
                  }}>
                    <img
                        src={template.apercu}
                        alt={template.nom}
                        style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }}
                    />
                    <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h2 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700 }}>{template.nom}</h2>
                      <p style={{ margin: '0 0 16px', color: '#6b6b6b', fontSize: 13, flex: 1 }}>
                        {template.composant ? '✅ Disponible' : '🚧 En construction'}
                      </p>
                      <button
                          onClick={() => ouvrirApercu(template)}
                          disabled={!template.composant}
                          style={{
                            width: '100%', padding: '11px 0', borderRadius: 10,
                            border: 'none', cursor: template.composant ? 'pointer' : 'not-allowed',
                            fontWeight: 700, fontSize: 14,
                            background: template.composant ? '#e63946' : '#e5e7eb',
                            color: template.composant ? 'white' : '#9ca3af',
                          }}
                      >
                        {template.composant ? 'Voir le template →' : 'Bientôt disponible'}
                      </button>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
    )
  }

  // ── PAGE CATÉGORIES ──
  return (
      <div style={{ minHeight: '100vh', background: '#f4f1ec' }}>
        <div style={{ padding: '40px 32px', maxWidth: 1180, margin: '0 auto' }}>
          <header style={{ marginBottom: 40 }}>
            <h1 style={{ margin: 0, fontSize: 34, fontWeight: 700 }}>Choisissez votre activité</h1>
            <p style={{ margin: '10px 0 0', color: '#4f4f4f', fontSize: 15 }}>
              Sélectionnez la catégorie qui correspond à votre commerce.
            </p>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
            {categories.map(cat => {
              const templates = groupes[cat]
              const dispo = templates.filter(t => t.composant).length
              return (
                  <button
                      key={cat}
                      onClick={() => ouvrirCategorie(cat)}
                      style={{
                        textAlign: 'left', background: 'white',
                        border: '1px solid #e5e7eb', borderRadius: 18,
                        padding: 28, cursor: 'pointer',
                        boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
                        transition: 'all .2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.boxShadow = '0 12px 28px rgba(230,57,70,0.15)'
                        e.currentTarget.style.border = '1px solid #e63946'
                        e.currentTarget.style.transform = 'translateY(-3px)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.06)'
                        e.currentTarget.style.border = '1px solid #e5e7eb'
                        e.currentTarget.style.transform = 'translateY(0)'
                      }}
                  >
                    <div style={{ fontSize: 40, marginBottom: 14 }}>{ICONES[cat] || '📦'}</div>
                    <h2 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700, color: '#1a1a1a' }}>{cat}</h2>
                    <p style={{ margin: 0, fontSize: 13, color: '#6b6b6b' }}>
                      {templates.length} style{templates.length > 1 ? 's' : ''} •{' '}
                      <span style={{ color: dispo > 0 ? '#16a34a' : '#9ca3af' }}>
                    {dispo} disponible{dispo > 1 ? 's' : ''}
                  </span>
                    </p>
                  </button>
              )
            })}
          </div>
        </div>
      </div>
  )
}

export default App