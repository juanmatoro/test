export const avatar = () => {
    const selector = 'app-avatar'

    const setTemplate = () => `
        <img
            src="./assets/images/avatar-jessica.jpeg"
            alt="Jessica Randall"
        />
    `

    document.querySelector(selector).outerHTML = setTemplate()
}
