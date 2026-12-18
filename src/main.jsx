import { createRoot } from "react-dom/client"
import MVPKitLight from "./MVPKitLight.jsx"

// Site settings — these replace the Framer property panel.
// Paths are relative so the site works at username.github.io/repo-name/ too.
const settings = {
    logo: "assets/logo.svg",
    logoHeight: 28,
    logoName: false,
    icon: "assets/rocket.svg", // the rocket that flies down the page
    iconSpin: true,
    person1: "assets/person-1.webp",
    person2: "assets/person-2.webp",
    person3: "assets/person-3.webp",
    flip1: false,
    flip2: false,
    flip3: false,
    email: "info@mvpkit.org",
    formEndpoint: "", // empty = send through FormSubmit to the email above
    ctaLink: "", // empty = "Book a call" scrolls to the contact form
    aboutLink: "",
    aboutLabel: "About",
    showCalculator: true,
    showFaq: true,
}

createRoot(document.getElementById("root")).render(<MVPKitLight {...settings} />)
