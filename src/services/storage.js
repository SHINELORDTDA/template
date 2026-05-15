export const saveSite = (slug, payload) => {
    localStorage.setItem(`site_${slug}`, JSON.stringify(payload))
}

export const getSite = (slug) => {
    const data = localStorage.getItem(`site_${slug}`)
    return data ? JSON.parse(data) : null
}