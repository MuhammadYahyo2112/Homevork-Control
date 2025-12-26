import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { setSubmissions } from '../store/slices/submissionsSlice';
import api from '../utils/api';
import { 
  LogOut, BookOpen, Award, CheckCircle, Clock, 
  AlertCircle, TrendingUp, User, FileText 
} from 'lucide-react';

export default function ParentDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: submissions } = useSelector((state) => state.submissions);

  const [childData, setChildData] = useState(null);
  const [ranking, setRanking] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const childId = user?.childId?._id || user?.childId;
      
      const [submissionsRes, rankingRes, childRes] = await Promise.all([
        api.get(`/submissions?studentId=${childId}`),
        api.get('/users/ranking'),
        api.get(`/users`)
      ]);

      dispatch(setSubmissions(submissionsRes.data));
      setRanking(rankingRes.data);
      
      const child = childRes.data.find(u => u._id === childId);
      setChildData(child);
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'bg-blue-100 text-blue-800';
      case 'reviewing': return 'bg-yellow-100 text-yellow-800';
      case 'revision': return 'bg-orange-100 text-orange-800';
      case 'approved': return 'bg-green-100 text-green-800';
      default: return 'bg-red-100 text-red-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'submitted': return 'Yuborilgan';
      case 'reviewing': return 'Ko\'rib chiqilmoqda';
      case 'revision': return 'Qayta ishlash kerak';
      case 'approved': return 'Qabul qilindi';
      default: return 'Topshirilmagan';
    }
  };

  const approvedSubmissions = submissions.filter(s => s.status === 'approved');
  const revisionSubmissions = submissions.filter(s => s.status === 'revision');
  const totalScore = submissions.reduce((sum, s) => sum + (s.score || 0), 0);

  const childRank = ranking.find(r => r.id === childData?._id);
  const groupRanking = ranking.filter(r => r.groupName === childData?.groupId?.name);
  const groupRank = groupRanking.findIndex(r => r.id === childData?._id) + 1;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User size={32} />
            <div>
              <h1 className="text-2xl font-bold">Ota-ona Paneli</h1>
              <p className="text-sm text-gray-300">Xush kelibsiz, {user?.fullName}</p>
            </div>
          </div>
          <button onClick={() => dispatch(logout())} className="btn-danger flex items-center gap-2">
            <LogOut size={20} />
            Chiqish
          </button>
        </div>
      </header>

      {/* Child Info */}
      <div className="bg-white border-b py-6">
        <div className="container mx-auto px-4">
          <div className="card max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {childData?.fullName?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{childData?.fullName || 'Yuklanmoqda...'}</h2>
                <p className="text-gray-600">
                  Guruh: {childData?.groupId?.name || 'Biriktirilmagan'}
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <Award className="mx-auto mb-2 text-yellow-500" size={32} />
                <p className="text-3xl font-bold text-black">{totalScore}</p>
                <p className="text-gray-600">Jami Ball</p>
              </div>
              <div className="text-center">
                <TrendingUp className="mx-auto mb-2 text-blue-500" size={32} />
                <p className="text-3xl font-bold text-black">#{childRank?.rank || '-'}</p>
                <p className="text-gray-600">Umumiy Reyting</p>
              </div>
              <div className="text-center">
                <Award className="mx-auto mb-2 text-green-500" size={32} />
                <p className="text-3xl font-bold text-black">#{groupRank || '-'}</p>
                <p className="text-gray-600">Guruh Reytingi</p>
              </div>
              <div className="text-center">
                <CheckCircle className="mx-auto mb-2 text-green-500" size={32} />
                <p className="text-3xl font-bold text-black">{approvedSubmissions.length}</p>
                <p className="text-gray-600">Qabul qilingan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <FileText className="inline mr-2" size={20} />
              Barcha Vazifalar
            </button>
            <button
              onClick={() => setActiveTab('approved')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'approved'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <CheckCircle className="inline mr-2" size={20} />
              Qabul qilingan
            </button>
            <button
              onClick={() => setActiveTab('revision')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'revision'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <AlertCircle className="inline mr-2" size={20} />
              Qayta ishlash
            </button>
            <button
              onClick={() => setActiveTab('ranking')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'ranking'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <Award className="inline mr-2" size={20} />
              Reyting
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Barcha Vazifalar</h2>
            <div className="grid gap-4">
              {submissions.map((s) => (
                <div key={s._id} className="card hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`status-badge ${getStatusColor(s.status)}`}>
                      {getStatusText(s.status)}
                    </span>
                    {s.score && (
                      <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                        {s.score} ball
                      </span>
                    )}
                    <span className="text-sm text-gray-500">
                      <Clock className="inline" size={16} /> {new Date(s.submittedAt).toLocaleDateString('uz-UZ')}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{s.assignmentId?.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Dars {s.assignmentId?.lessonNumber}
                  </p>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    {s.link}
                  </a>
                  {s.teacherComment && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-semibold mb-1">O'qituvchi kommentariyasi:</p>
                      <p className="text-sm text-gray-700">{s.teacherComment}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Approved Tab */}
        {activeTab === 'approved' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Qabul qilingan vazifalar</h2>
            <div className="grid gap-4">
              {approvedSubmissions.map((s) => (
                <div key={s._id} className="card hover:shadow-xl transition-shadow border-l-4 border-green-500">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-green-100 text-green-800 status-badge">
                      Qabul qilindi
                    </span>
                    <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                      {s.score} ball
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{s.assignmentId?.title}</h3>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    {s.link}
                  </a>
                  {s.teacherComment && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-700">{s.teacherComment}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Revision Tab */}
        {activeTab === 'revision' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Qayta ishlash kerak</h2>
            {revisionSubmissions.length === 0 ? (
              <div className="card text-center py-12">
                <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
                <p className="text-xl text-gray-600">
                  Qayta ishlash kerak bo'lgan vazifalar yo'q!
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {revisionSubmissions.map((s) => (
                  <div key={s._id} className="card hover:shadow-xl transition-shadow border-l-4 border-orange-500">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-orange-100 text-orange-800 status-badge">
                        Qayta ishlash
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{s.assignmentId?.title}</h3>
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-sm mb-3 block"
                    >
                      {s.link}
                    </a>
                    {s.teacherComment && (
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <p className="text-sm font-semibold mb-1">O'qituvchi kommentariyasi:</p>
                        <p className="text-sm text-gray-700">{s.teacherComment}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Ranking Tab */}
        {activeTab === 'ranking' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Reyting Jadvali</h2>
            
            {/* Group Ranking */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">Guruh bo'yicha reyting</h3>
              <div className="card">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4">O'rin</th>
                      <th className="text-left py-3 px-4">Ism</th>
                      <th className="text-right py-3 px-4">Ball</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupRanking.map((r, index) => (
                      <tr 
                        key={r.id} 
                        className={`border-b border-gray-100 ${
                          r.id === childData?._id ? 'bg-yellow-50 font-bold' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          {index === 0 && <Award className="inline text-yellow-500" size={20} />}
                          {index === 1 && <Award className="inline text-gray-400" size={20} />}
                          {index === 2 && <Award className="inline text-orange-500" size={20} />}
                          {' '}#{index + 1}
                        </td>
                        <td className="py-3 px-4">
                          {r.fullName}
                          {r.id === childData?._id && (
                            <span className="ml-2 text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                              Farzandim
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right font-bold">{r.totalScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Overall Ranking */}
            <div>
              <h3 className="text-xl font-bold mb-4">Umumiy reyting</h3>
              <div className="card">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4">O'rin</th>
                      <th className="text-left py-3 px-4">Ism</th>
                      <th className="text-left py-3 px-4">Guruh</th>
                      <th className="text-right py-3 px-4">Ball</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ranking.slice(0, 20).map((r, index) => (
                      <tr 
                        key={r.id} 
                        className={`border-b border-gray-100 ${
                          r.id === childData?._id ? 'bg-yellow-50 font-bold' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          {index === 0 && <Award className="inline text-yellow-500" size={20} />}
                          {index === 1 && <Award className="inline text-gray-400" size={20} />}
                          {index === 2 && <Award className="inline text-orange-500" size={20} />}
                          {' '}#{r.rank}
                        </td>
                        <td className="py-3 px-4">
                          {r.fullName}
                          {r.id === childData?._id && (
                            <span className="ml-2 text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                              Farzandim
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">{r.groupName}</td>
                        <td className="py-3 px-4 text-right font-bold">{r.totalScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
