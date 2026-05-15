import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Editor from './pages/Editor'
import Site from './pages/Site'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/editor/:id" element={<Editor />} />
                <Route path="/site/:slug" element={<Site />} />
            </Routes>
        </BrowserRouter>
    )
}