
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToSection() {
    const location = useLocation()

    useEffect(() => {
        const sections = {
            '/about': 'abt-me',
            '/projects': 'projects',
            '/contact': 'contact'
        }

        const sectionId = location.hash
            ? location.hash.substring(1)
            : sections[location.pathname]

        requestAnimationFrame(() => {
            if (sectionId) {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: 'smooth'
                })
            } else {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                })
            }
        })
    }, [location.pathname, location.hash])

    return null
}

export default ScrollToSection
