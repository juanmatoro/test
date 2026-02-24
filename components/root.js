export const root = () => {
    const selector = 'app-root'

    const setTemplate = () => `
        <main>
            <app-profile-card></app-profile-card>
            <app-attribution></app-attribution>
        </main>
    `

    document.querySelector(selector).outerHTML = setTemplate()
}
