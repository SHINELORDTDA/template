import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { TEMPLATES } from "../data/templates"
import { FaArrowLeft, FaPen } from "react-icons/fa"

export default function Home() {
    const [activeTemplate, setActiveTemplate] = useState(null)
    const navigate = useNavigate()

    const openTemplate = (template) => setActiveTemplate(template)
    const closeTemplate = () => setActiveTemplate(null)

    // ───────── PREVIEW ─────────
    if (activeTemplate) {
        const Template = activeTemplate.composant

        return (
            <div style={styles.page}>

                {/* TOP BAR */}
                <div style={styles.topbar}>
                    <button onClick={closeTemplate} style={styles.btnLight}>
                        <FaArrowLeft /> Retour
                    </button>

                    <div style={styles.title}>
                        {activeTemplate.nom}
                    </div>

                    <button
                        onClick={() => navigate(`/editor/${activeTemplate.id}`)}
                        style={styles.btnDark}
                    >
                        <FaPen /> Personnaliser
                    </button>
                </div>

                {/* PREVIEW */}
                <div style={{ flex: 1, overflow: "auto" }}>
                    <Template data={activeTemplate.mockData} />
                </div>
            </div>
        )
    }

    // ───────── LIST ─────────
    return (
        <div style={styles.listPage}>
            <h1 style={styles.h1}>Templates</h1>

            <div style={styles.grid}>
                {TEMPLATES.map((t) => {
                    const Template = t.composant

                    return (
                        <div
                            key={t.id}
                            onClick={() => openTemplate(t)}
                            style={styles.card}
                        >
                            <div style={{ height: 420, overflow: "hidden" }}>
                                <Template data={t.mockData} />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

const styles = {
    page: { height: "100vh", display: "flex", flexDirection: "column" },

    topbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
        borderBottom: "1px solid #eee",
        background: "#fafafa"
    },

    title: { fontWeight: 600, fontSize: 14 },

    btnDark: {
        background: "#111",
        color: "#fff",
        border: "none",
        padding: "8px 12px",
        borderRadius: 8,
        cursor: "pointer",
        display: "flex",
        gap: 6,
        alignItems: "center"
    },

    btnLight: {
        background: "#eee",
        border: "none",
        padding: "8px 12px",
        borderRadius: 8,
        cursor: "pointer",
        display: "flex",
        gap: 6,
        alignItems: "center"
    },

    listPage: { padding: 40, background: "#f5f5f5", minHeight: "100vh" },

    h1: { marginBottom: 30 },

    grid: { display: "flex", flexDirection: "column", gap: 30 },

    card: {
        border: "1px solid #ddd",
        borderRadius: 10,
        overflow: "hidden",
        cursor: "pointer",
        background: "#fff"
    }
}