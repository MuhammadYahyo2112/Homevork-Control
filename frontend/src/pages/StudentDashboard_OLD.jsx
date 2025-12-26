import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice';
import { setAssignments } from '../store/slices/assignmentsSlice';
import { setSubmissions, addSubmission } from '../store/slices/submissionsSlice';
import { setUsers } from '../store/slices/usersSlice';
import api from '../utils/api';
import { 
  LogOut, BookOpen, FileText, CheckCircle, Award,
  Clock, AlertCircle, TrendingUp, ExternalLink, Home 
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

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [assignmentsRes, submissionsRes, rankingRes] = await Promise.all([
        api.get(`/assignments?groupId=${user?.groupId?._id || user?.groupId}`),
        api.get('/submissions'),
        api.get('/users/ranking')
      ]);
      dispatch(setAssignments(assignmentsRes.data));
      dispatch(setSubmissions(submissionsRes.data));
      setRanking(rankingRes.data);
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/submissions', {
        assignmentId: selectedAssignment._id,
        link
      });
      dispatch(addSubmission(response.data));
      setShowModal(false);
      setLink('');
      alert('Vazifa yuborildi!');
      fetchData();
    } catch (error) {
      alert('Xatolik yuz berdi');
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

  const mySubmissions = submissions.filter(s => s.studentId?._id === user?.id || s.studentId === user?.id);
  
  const getSubmissionForAssignment = (assignmentId) => {
    return mySubmissions.find(s => s.assignmentId?._id === assignmentId || s.assignmentId === assignmentId);
  };

  const approvedSubmissions = mySubmissions.filter(s => s.status === 'approved');
  const revisionSubmissions = mySubmissions.filter(s => s.status === 'revision');
  const submittedSubmissions = mySubmissions.filter(s => s.status === 'submitted' || s.status === 'reviewing');

  const myRank = ranking.find(r => r.id === user?.id);
  const myGroupRanking = ranking.filter(r => r.groupName === user?.groupId?.name);
  const myGroupRank = myGroupRanking.findIndex(r => r.id === user?.id) + 1;

  const totalScore = mySubmissions.reduce((sum, s) => sum + (s.score || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={32} />
            <div>
              <h1 className="text-2xl font-bold">O'quvchi Paneli</h1>
              <p className="text-sm text-gray-300">Xush kelibsiz, {user?.fullName}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/student/home')} 
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
            >
              <Home size={20} />
              Bosh sahifa
            </button>
            <button onClick={() => dispatch(logout())} className="btn-danger flex items-center gap-2">
              <LogOut size={20} />
              Chiqish
            </button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="bg-white border-b py-6">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="card text-center">
              <Award className="mx-auto mb-2 text-yellow-500" size={32} />
              <p className="text-3xl font-bold text-black">{totalScore}</p>
              <p className="text-gray-600">Jami Ball</p>
            </div>
            <div className="card text-center">
              <TrendingUp className="mx-auto mb-2 text-blue-500" size={32} />
              <p className="text-3xl font-bold text-black">#{myRank?.rank || '-'}</p>
              <p className="text-gray-600">Umumiy Reyting</p>
            </div>
            <div className="card text-center">
              <Award className="mx-auto mb-2 text-green-500" size={32} />
              <p className="text-3xl font-bold text-black">#{myGroupRank || '-'}</p>
              <p className="text-gray-600">Guruh Reytingi</p>
            </div>
            <div className="card text-center">
              <CheckCircle className="mx-auto mb-2 text-green-500" size={32} />
              <p className="text-3xl font-bold text-black">{approvedSubmissions.length}</p>
              <p className="text-gray-600">Qabul qilingan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('assignments')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'assignments'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <FileText className="inline mr-2" size={20} />
              Vazifalar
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
        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Vazifalar</h2>
            <div className="grid gap-4">
              {assignments.map((a) => {
                const submission = getSubmissionForAssignment(a._id);
                return (
                  <div key={a._id} className="card hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                            Dars {a.lessonNumber}
                          </span>
                          <span className="text-sm text-gray-500">
                            <Clock className="inline" size={16} /> {new Date(a.deadline).toLocaleDateString('uz-UZ')}
                          </span>
                          {submission && (
                            <span className={`status-badge ${getStatusColor(submission.status)}`}>
                              {getStatusText(submission.status)}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{a.title}</h3>
                        <p className="text-gray-600 mb-3">{a.description}</p>
                        {submission && submission.score && (
                          <div className="mb-2">
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                              {submission.score} ball
                            </span>
                          </div>
                        )}
                        {submission?.teacherComment && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm font-semibold mb-1">O'qituvchi kommentariyasi:</p>
                            <p className="text-sm text-gray-700">{submission.teacherComment}</p>
                          </div>
                        )}
                      </div>
                      {(!submission || submission.status === 'revision') && (
                        <button
                          onClick={() => {
                            setSelectedAssignment(a);
                            setLink(submission?.link || '');
                            setShowModal(true);
                          }}
                          className="btn-primary ml-4"
                        >
                          {submission ? 'Qayta yuborish' : 'Yuborish'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Approved Tab */}
        {activeTab === 'approved' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Qabul qilingan vazifalar</h2>
            <div className="grid gap-4">
              {approvedSubmissions.map((s) => (
                <div key={s._id} className="card hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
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
                    className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                  >
                    <ExternalLink size={16} />
                    {s.link}
                  </a>
                  {s.teacherComment && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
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
            <div className="grid gap-4">
              {revisionSubmissions.map((s) => (
                <div key={s._id} className="card hover:shadow-xl transition-shadow border-2 border-orange-200">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-orange-100 text-orange-800 status-badge">
                      Qayta ishlash
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{s.assignmentId?.title}</h3>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm flex items-center gap-1 mb-3"
                  >
                    <ExternalLink size={16} />
                    {s.link}
                  </a>
                  {s.teacherComment && (
                    <div className="p-3 bg-orange-50 rounded-lg mb-3">
                      <p className="text-sm font-semibold mb-1">O'qituvchi kommentariyasi:</p>
                      <p className="text-sm text-gray-700">{s.teacherComment}</p>
                    </div>
                  )}
                  <button
                    onClick={() => {
                      const assignment = assignments.find(a => a._id === s.assignmentId?._id);
                      setSelectedAssignment(assignment);
                      setLink(s.link);
                      setShowModal(true);
                    }}
                    className="btn-primary"
                  >
                    Qayta yuborish
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ranking Tab */}
        {activeTab === 'ranking' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Reyting Jadvali</h2>
            
            {/* Group Ranking */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">Guruh bo'yicha</h3>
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
                    {myGroupRanking.map((r, index) => (
                      <tr 
                        key={r.id} 
                        className={`border-b border-gray-100 ${
                          r.id === user?.id ? 'bg-yellow-50 font-bold' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          {index === 0 && <Award className="inline text-yellow-500" size={20} />}
                          {index === 1 && <Award className="inline text-gray-400" size={20} />}
                          {index === 2 && <Award className="inline text-orange-500" size={20} />}
                          {' '}#{index + 1}
                        </td>
                        <td className="py-3 px-4">{r.fullName}</td>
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
                          r.id === user?.id ? 'bg-yellow-50 font-bold' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          {index === 0 && <Award className="inline text-yellow-500" size={20} />}
                          {index === 1 && <Award className="inline text-gray-400" size={20} />}
                          {index === 2 && <Award className="inline text-orange-500" size={20} />}
                          {' '}#{r.rank}
                        </td>
                        <td className="py-3 px-4">{r.fullName}</td>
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

      {/* Submit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold mb-6">Vazifa Yuborish</h2>
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <p className="font-bold">{selectedAssignment?.title}</p>
              <p className="text-sm text-gray-600">{selectedAssignment?.description}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Link (GitHub, Netlify, CodeSandbox)
                </label>
                <input
                  type="url"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="input-field"
                  placeholder="https://..."
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  GitHub, Netlify yoki CodeSandbox linkini kiriting
                </p>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  Yuborish
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-secondary flex-1"
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
