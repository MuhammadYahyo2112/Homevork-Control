import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice';
import { setAssignments } from '../store/slices/assignmentsSlice';
import { setSubmissions } from '../store/slices/submissionsSlice';
import api from '../utils/api';
import { 
  LogOut, BookOpen, FileText, CheckCircle, Award,
  Clock, TrendingUp, Home, Menu, X, Target, Coins
} from 'lucide-react';

export default function StudentDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { list: assignments } = useSelector((state) => state.assignments);
  const { list: submissions } = useSelector((state) => state.submissions);

  const [activeTab, setActiveTab] = useState('assignments');
  const [showModal, setShowModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [ranking, setRanking] = useState([]);
  const [link, setLink] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [assignmentsRes, submissionsRes, statsRes] = await Promise.all([
        api.get('/assignments'),
        api.get(`/submissions/student/${user.id}`),
        api.get('/house/stats')
      ]);
      
      dispatch(setAssignments(assignmentsRes.data));
      dispatch(setSubmissions(submissionsRes.data));
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleSubmit = async (assignmentId) => {
    if (!link) return;
    try {
      await api.post('/submissions', { assignmentId, link });
      setShowModal(false);
      setLink('');
      fetchData();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const menuItems = [
    { icon: Home, label: 'Asosiy', path: '/' },
    { icon: BookOpen, label: 'Vazifalar', path: '/assignments' },
    { icon: Home, label: 'Uyim', path: '/student/house' },
    { icon: Award, label: 'Do\'kon', path: '/student/shop' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-30 -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-20 -bottom-48 -right-48 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      {/* Header */}
      <div className="relative z-10 bg-transparent backdrop-blur-xl border-b border-white/10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="gradient-card p-3 rounded-2xl shadow-xl">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-black hover:text-white transition-colors cursor-default">
                  Dashboard
                </h1>
                <p className="text-sm text-gray-300 hover:text-white transition-colors">
                  Xush kelibsiz, {user?.fullName}
                </p>
              </div>
            </div>

              <div className="flex items-center gap-3">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden bg-white/10 hover:bg-white/20 p-3 rounded-xl backdrop-blur-xl transition-all border border-white/20"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <button
                onClick={handleLogout}
                className="hidden lg:flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 px-5 py-3 rounded-xl backdrop-blur-xl transition-all border border-red-500/30 font-semibold hover:scale-105"
              >
                <LogOut className="w-5 h-5" />
                <span className="hover:text-white transition-colors">Chiqish</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="lg:hidden mt-4 space-y-2 animate-slide-down">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    navigate(item.path);
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl backdrop-blur-xl transition-all hover:scale-105"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-semibold hover:text-white transition-colors">{item.label}</span>
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 bg-red-500/20 hover:bg-red-500/30 px-4 py-3 rounded-xl backdrop-blur-xl transition-all border border-red-500/30 font-semibold hover:scale-105"
              >
                <LogOut className="w-5 h-5" />
                <span className="hover:text-white transition-colors">Chiqish</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="gradient-card rounded-3xl p-6 border border-white/10 hover:scale-105 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-4">
              <div className="gradient-card p-3 rounded-2xl">
                <Coins className="w-8 h-8 text-white" />
              </div>
              <TrendingUp className="w-6 h-6 text-white/60" />
            </div>
            <p className="text-3xl font-black mb-1 text-white">
              {stats?.totalCoins || 0}
            </p>
            <p className="text-sm text-gray-300 font-semibold">
              Jami Coinlar
            </p>
          </div>

          <div className="gradient-card rounded-3xl p-6 border border-white/10 hover:scale-105 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-4">
              <div className="gradient-card p-3 rounded-2xl">
                <Home className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1 text-white">
              {stats?.totalRooms || 1} xona
            </p>
            <p className="text-sm text-gray-300 font-semibold">
              Mening Uyim
            </p>
          </div>

          <div className="gradient-card rounded-3xl p-6 border border-white/10 hover:scale-105 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-4">
              <div className="gradient-card p-3 rounded-2xl">
                <Target className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1 text-white">
              {user?.totalScore || 0}
            </p>
            <p className="text-sm text-gray-300 font-semibold">
              Jami Ball
            </p>
          </div>

          <div className="gradient-card rounded-3xl p-6 border border-white/10 hover:scale-105 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-4">
              <div className="gradient-card p-3 rounded-2xl">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1 text-white">
              {submissions?.filter(s => s.status === 'approved').length || 0}
            </p>
            <p className="text-sm text-gray-300 font-semibold">
              Tasdiqlangan
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Assignments */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:bg-white/8 transition-all">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-3 hover:text-white transition-colors">
              <BookOpen className="w-7 h-7" />
              So'nggi Vazifalar
            </h2>

            {assignments?.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-gray-400 hover:text-white transition-colors">
                  Hozircha vazifalar yo'q
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {assignments?.slice(0, 5).map((assignment) => (
                  <div
                    key={assignment._id}
                    className="bg-black/30 hover:bg-black/50 rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
                  >
                    <h3 className="font-bold mb-2 group-hover:text-white transition-colors">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2 group-hover:text-gray-300 transition-colors">
                      {assignment.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-xs text-gray-400 group-hover:text-white transition-colors">
                        <Clock className="w-4 h-4" />
                        {new Date(assignment.deadline).toLocaleDateString('uz-UZ')}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedAssignment(assignment);
                          setShowModal(true);
                        }}
                        className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
                      >
                        Topshirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submissions */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:bg-white/8 transition-all">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-3 hover:text-white transition-colors">
              <Award className="w-7 h-7" />
              Topshiriqlarim
            </h2>

            {submissions?.length === 0 ? (
              <div className="text-center py-12">
                <Award className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-gray-400 hover:text-white transition-colors">
                  Hozircha topshiriqlar yo'q
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {submissions?.slice(0, 5).map((submission) => (
                  <div
                    key={submission._id}
                    className="bg-black/30 hover:bg-black/50 rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold truncate flex-1 group-hover:text-white transition-colors">
                        {submission.assignmentId?.title || 'Vazifa'}
                      </h3>
                      {submission.status === 'approved' && (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        submission.status === 'approved' 
                          ? 'bg-green-500/20 text-green-300'
                          : submission.status === 'revision'
                          ? 'bg-orange-500/20 text-orange-300'
                          : 'bg-blue-500/20 text-blue-300'
                      }`}>
                        {submission.status === 'approved' ? '✓ Tasdiqlandi' :
                         submission.status === 'revision' ? '↻ Qayta ishlash' :
                         '⏳ Ko\'rib chiqilmoqda'}
                      </span>
                      {submission.score && (
                        <span className="text-lg font-black text-yellow-400">
                          {submission.score} ball
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => navigate('/student/house')}
            className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 hover:from-blue-500/30 hover:to-blue-600/30 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30 transition-all hover:scale-105 group"
          >
            <Home className="w-10 h-10 mx-auto mb-3 text-blue-300 group-hover:text-white transition-colors" />
            <p className="font-bold text-center group-hover:text-white transition-colors">Uyim</p>
          </button>

          <button
            onClick={() => navigate('/student/shop')}
            className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 hover:from-purple-500/30 hover:to-purple-600/30 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 transition-all hover:scale-105 group"
          >
            <Award className="w-10 h-10 mx-auto mb-3 text-purple-300 group-hover:text-white transition-colors" />
            <p className="font-bold text-center group-hover:text-white transition-colors">Do'kon</p>
          </button>

          <button
            className="bg-gradient-to-br from-green-500/20 to-green-600/20 hover:from-green-500/30 hover:to-green-600/30 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30 transition-all hover:scale-105 group"
          >
            <BookOpen className="w-10 h-10 mx-auto mb-3 text-green-300 group-hover:text-white transition-colors" />
            <p className="font-bold text-center group-hover:text-white transition-colors">Vazifalar</p>
          </button>

          <button
            onClick={() => navigate('/student/yoyo')}
            className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 hover:from-orange-500/30 hover:to-orange-600/30 backdrop-blur-xl rounded-2xl p-6 border border-orange-500/30 transition-all hover:scale-105 group"
          >
            <Target className="w-10 h-10 mx-auto mb-3 text-orange-300 group-hover:text-white transition-colors" />
            <p className="font-bold text-center group-hover:text-white transition-colors">O'yin</p>
          </button>

          <button
            onClick={() => navigate('/chat')}
            className="bg-gradient-to-br from-gray-700/20 to-gray-900/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10 transition-all hover:scale-105 group"
          >
            <BookOpen className="w-10 h-10 mx-auto mb-3 text-white" />
            <p className="font-bold text-center group-hover:text-white transition-colors">Chat</p>
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-white/20 rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-black mb-4 hover:text-white transition-colors">
              Vazifani Topshirish
            </h3>
            <p className="text-gray-300 mb-6 hover:text-white transition-colors">
              {selectedAssignment?.title}
            </p>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="GitHub link yoki boshqa..."
              className="w-full bg-white/5 border-2 border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:outline-none transition-all mb-6"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowModal(false);
                  setLink('');
                }}
                className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-xl font-semibold transition-all hover:scale-105"
              >
                <span className="hover:text-white transition-colors">Bekor qilish</span>
              </button>
              <button
                onClick={() => handleSubmit(selectedAssignment._id)}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 py-3 rounded-xl font-semibold transition-all hover:scale-105"
              >
                <span className="hover:text-white transition-colors">Topshirish</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}