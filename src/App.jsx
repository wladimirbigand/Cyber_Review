import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'
import Home from './pages/Home.jsx'
import ChapterPage from './pages/ChapterPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="chapitre/:chapterId" element={<ChapterPage />} />
      </Route>
    </Routes>
  )
}
