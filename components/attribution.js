export const attribution = () => {
    const selector = 'app-attribution'

    const setTemplate = () => `
        <footer>
            <small>
                Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>.
                Coded by <a href="#">Juanma</a>.
            </small>
        </footer>
    `

    document.querySelector(selector).outerHTML = setTemplate()
}
