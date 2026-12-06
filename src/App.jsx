
import { Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function Portfolio() {
    return (
        <>
            <Home />
            <About />
            <Projects />
            <Contact />
        </>
    )
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Portfolio />} />
                <Route path="about" element={<Portfolio />} />
                <Route path="projects" element={<Portfolio />} />
                <Route path="contact" element={<Portfolio />} />
                <Route path="projects/:name" element={<ProjectDetail />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}

export default App
