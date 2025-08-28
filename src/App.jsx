import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ErrorPage from './pages/ErrorPage';
import LandingPage from './pages/LandingPage';
import RoomPage from './pages/RoomPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/room/:roomName" element={<RoomPage />} />
      <Route path="*" element={<ErrorPage message="Page Not Found" />} />
    </Routes>
  )
}

export default App;