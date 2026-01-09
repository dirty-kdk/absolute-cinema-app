import HomePage from '@/pages/HomePage'
import { Layout } from '@/components/Layout/Layout'
import { Routes, BrowserRouter, Route } from 'react-router-dom'
import SearchPage from '@/pages/SearchPage'
import MovieDetailsPage from '@/pages/MovieDetails/MovieDetailsPage'
import './App.css'
import FavoritePage from '@/pages/FavoritePages'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Главная страница */}
          <Route path="/" element={<HomePage />} />

          {/* Страница поиска */}
          <Route path="/search" element={<SearchPage />} />

           {/* Страница фильма */}
          <Route path="/movie/:id" element={<MovieDetailsPage />} />

          {/* Страница избранного */}
          <Route path="/favorites" element={<FavoritePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App;
