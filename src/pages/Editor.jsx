import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import { TEMPLATES } from "../data/templates"
import { saveSite } from "../services/storage"

export default function Editor() {
    const { id } = useParams()
    const navigate = useNavigate()

    const template = TEMPLATES.find(t => t.id === id)
    const Template = template?.composant

    const [data, setData] = useState(template?.mockData || {})

    const update = (key, value) => {
        setData(prev => ({ ...prev, [key]: value }))
    }

    const handleImage = (e, key) => {
        const file = e.target.files[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = () => update(key, reader.result)
        reader.readAsDataURL(file)
    }

    const save = () => {
        const slug = (data.nomSite || "site")
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
        saveSite(slug, { templateId: id, data })
        navigate(`/site/${slug}`)
    }

    if (!Template) return <div>Template introuvable</div>

    return (
        <div style={styles.wrapper}>

            {/* PREVIEW */}
            <div style={styles.preview}>
                <Template data={data} />
            </div>

            {/* SIDEBAR */}
            <div style={styles.sidebar}>

                <h2 style={styles.h2}>Editor</h2>

                {/* SITE */}
                <Section title="Site">
                    <Input
                        label="Nom du site"
                        value={data.nomSite || ""}
                        onChange={(e) => update("nomSite", e.target.value)}
                    />
                </Section>

                {/* COLORS */}
                <Section title="Couleurs">
                    <ColorInput
                        label="Couleur principale"
                        value={data.couleurPrincipale || "#000000"}
                        onChange={(e) => update("couleurPrincipale", e.target.value)}
                    />
                    <ColorInput
                        label="Fond du footer"
                        value={data.footerBg || "#111111"}
                        onChange={(e) => update("footerBg", e.target.value)}
                    />
                    <ColorInput
                        label="Texte du footer"
                        value={data.footerColor || "#dddddd"}
                        onChange={(e) => update("footerColor", e.target.value)}
                    />
                </Section>

                {/* HERO */}
                <Section title="Hero">
                    <Input
                        label="Titre"
                        value={data.heroTitre || ""}
                        onChange={(e) => update("heroTitre", e.target.value)}
                    />
                    <TextArea
                        label="Description"
                        value={data.heroDesc || ""}
                        onChange={(e) => update("heroDesc", e.target.value)}
                    />
                    <FileInput
                        label="Image Hero"
                        onChange={(e) => handleImage(e, "heroImage")}
                    />
                </Section>

                {/* LOGO */}
                <Section title="Logo">
                    <FileInput
                        label="Logo"
                        onChange={(e) => handleImage(e, "logo")}
                    />
                </Section>

                {/* SAVE */}
                <button onClick={save} style={styles.btn}>
                    Save & Publish
                </button>

            </div>
        </div>
    )
}

/* ───────── COMPONENTS ───────── */

function Section({ title, children }) {
    return (
        <div style={{ marginBottom: 16 }}>
            <div style={styles.sectionTitle}>{title}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {children}
            </div>
        </div>
    )
}

function Input({ label, ...props }) {
    return (
        <div>
            <div style={styles.label}>{label}</div>
            <input {...props} style={styles.input} />
        </div>
    )
}

function TextArea({ label, ...props }) {
    return (
        <div>
            <div style={styles.label}>{label}</div>
            <textarea {...props} style={{ ...styles.input, height: 90 }} />
        </div>
    )
}

function FileInput({ label, onChange }) {
    return (
        <div>
            <div style={styles.label}>{label}</div>
            <input type="file" onChange={onChange} />
        </div>
    )
}

function ColorInput({ label, value, onChange }) {
    return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <div style={styles.label}>{label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, color: "#999" }}>{value}</span>
                <input
                    type="color"
                    value={value}
                    onChange={onChange}
                    style={styles.colorSwatch}
                />
            </div>
        </div>
    )
}

/* ───────── STYLE ───────── */

const styles = {
    wrapper: { display: "flex", height: "100vh" },
    preview: { flex: 1, overflow: "auto", background: "#f5f5f5" },
    sidebar: {
        width: 340,
        borderLeft: "1px solid #eee",
        padding: 20,
        background: "#fff",
        overflowY: "auto",
    },
    h2: { fontSize: 16, marginBottom: 16 },
    sectionTitle: { fontSize: 12, color: "#777", marginBottom: 6, fontWeight: 600 },
    label: { fontSize: 11, color: "#777", marginBottom: 4 },
    input: {
        width: "100%",
        padding: 10,
        border: "1px solid #ddd",
        borderRadius: 8,
        fontSize: 13,
        boxSizing: "border-box",
    },
    colorSwatch: {
        width: 36,
        height: 36,
        border: "1px solid #ddd",
        borderRadius: 8,
        cursor: "pointer",
        padding: 2,
        background: "none",
    },
    btn: {
        width: "100%",
        padding: 12,
        background: "#111",
        color: "#fff",
        border: "none",
        borderRadius: 10,
        cursor: "pointer",
        marginTop: 10
    }
}