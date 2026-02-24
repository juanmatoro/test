export const profileCard = () => {
    const selector = 'app-profile-card'

    const setTemplate = () => `
        <article>
            <app-avatar></app-avatar>
            <app-profile-info></app-profile-info>
            <app-social-links></app-social-links>
        </article>
    `

    document.querySelector(selector).outerHTML = setTemplate()
}
