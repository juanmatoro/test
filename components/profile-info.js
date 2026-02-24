export const profileInfo = () => {
    const selector = 'app-profile-info'

    const setTemplate = () => `
        <header>
            <h1>Jessica Randall</h1>
            <address>London, United Kingdom</address>
            <blockquote>"Front-end developer and avid reader."</blockquote>
        </header>
    `

    document.querySelector(selector).outerHTML = setTemplate()
}
