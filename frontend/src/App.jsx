import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loadUser } from './store/slices/authSlice';
import { ToastProvider } from './components/Toast';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import RegistrarDashboard from './pages/RegistrarDashboard';
import CuratorDashboard from './pages/CuratorDashboard';
import StudentHome from './pages/StudentHome';
import House3DViewer from './pages/House3DViewer';
import ShopPage from './pages/ShopPage';
import YoYoGame from './pages/YoYoGame';
import ChatPage from './pages/ChatPage';
import GradientWrapper from './components/GradientWrapper';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  if (!isAuthenticated) {
    return (
      <ToastProvider>
        <Login />
      </ToastProvider>
    );
  }

  const getDashboard = () => {
    switch (user?.role) {
      case 'admin':
      case 'super_admin':
        return <AdminDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'student':
        return <StudentDashboard />;
      case 'parent':
        return <ParentDashboard />;
      case 'registrar':
        return <RegistrarDashboard />;
      case 'curator':
        return <CuratorDashboard />;
      default:
        return <Navigate to="/" />;
    }
  };

  return (
    <ToastProvider>
      <GradientWrapper>
        <Routes>
          <Route path="/" element={getDashboard()} />
          <Route path="/student/home" element={<StudentHome />} />
          <Route path="/student/house" element={<House3DViewer />} />
          <Route path="/student/shop" element={<ShopPage />} />
          <Route path="/student/yoyo" element={<YoYoGame />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </GradientWrapper>
    </ToastProvider>
  );
}

export default App;
