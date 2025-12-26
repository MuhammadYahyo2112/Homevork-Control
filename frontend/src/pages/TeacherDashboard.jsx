import { useState, useEffect } from 'react';
import ChatList from '../components/ChatList';
import ChatWindow from '../components/ChatWindow';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { setGroups } from '../store/slices/groupsSlice';
import { setAssignments, addAssignment } from '../store/slices/assignmentsSlice';
import { setSubmissions, updateSubmission } from '../store/slices/submissionsSlice';
import api from '../utils/api';
import { 
  LogOut, BookOpen, FileText, Users, CheckCircle, 
  XCircle, Clock, Edit, Award, TrendingUp 
} from 'lucide-react';

export default function TeacherDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: groups } = useSelector((state) => state.groups);
  const { list: assignments } = useSelector((state) => state.assignments);
  const { list: submissions } = useSelector((state) => state.submissions);

  const [activeTab, setActiveTab] = useState('groups');
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [reviewModal, setReviewModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    lessonNumber: '',
    deadline: '',
    groupId: '',
    score: '',
    status: 'approved',
    teacherComment: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [groupsRes, assignmentsRes, submissionsRes] = await Promise.all([
        api.get('/groups'),
        api.get('/assignments'),
        api.get('/submissions')
      ]);
      dispatch(setGroups(groupsRes.data));
      dispatch(setAssignments(assignmentsRes.data));
      dispatch(setSubmissions(submissionsRes.data));
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/assignments', {
        title: formData.title,
        description: formData.description,
        lessonNumber: parseInt(formData.lessonNumber),
        groupId: formData.groupId,
        deadline: formData.deadline
      });
      dispatch(addAssignment(response.data));
      setShowModal(false);
      alert('Vazifa yaratildi!');
      fetchData();
    } catch (error) {
      alert('Xatolik yuz berdi');
    }
  };

  const handleReviewSubmission = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put(`/submissions/${selectedSubmission._id}/review`, {
        score: parseInt(formData.score),
        status: formData.status,
        teacherComment: formData.teacherComment
      });
      dispatch(updateSubmission(response.data));
      setReviewModal(false);
      alert('Tekshirildi!');
      fetchData();
    } catch (error) {
      alert('Xatolik yuz berdi');
    }
  };

  const openReviewModal = (submission) => {
    setSelectedSubmission(submission);
    setFormData({
      ...formData,
      score: submission.score || '',
      status: submission.status,
      teacherComment: submission.teacherComment || ''
    });
    setReviewModal(true);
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
      case 'revision': return 'Qayta ishlash';
      case 'approved': return 'Tasdiqlangan';
      default: return 'Topshirilmagan';
    }
  };

  const filteredSubmissions = submissions.filter(s => {
    if (filterStatus === 'all') return true;
    return s.status === filterStatus;
  });

  return (
    <div className="teacher-gradient-bg">
      {/* Header */}
      <header className="gradient-header text-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={32} />
            <div>
              <h1 className="text-2xl font-bold">O'qituvchi Paneli</h1>
              <p className="text-sm text-gray-300">Xush kelibsiz, {user?.fullName}</p>
            </div>
          </div>
          <button onClick={() => dispatch(logout())} className="btn-danger flex items-center gap-2">
            <LogOut size={20} />
            Chiqish
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white/6 border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('groups')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'groups'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <Users className="inline mr-2" size={20} />
              Guruhlar
            </button>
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
              onClick={() => setActiveTab('submissions')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'submissions'
                  ? 'text-black border-b-4 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <CheckCircle className="inline mr-2" size={20} />
              Topshiriqlar
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
        {/* Groups Tab */}
        {activeTab === 'groups' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Mening Guruhlarim</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((g) => (
                <div key={g._id} className="gradient-card hover:shadow-xl transition-shadow">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2">{g.name}</h3>
                    <p className="text-sm text-gray-600">
                      O'quvchilar: {g.students?.length || 0} ta
                    </p>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <p><strong>Kunlar:</strong> {g.days?.join(', ')}</p>
                    <p><strong>Vaqt:</strong> {g.time}</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedGroup(g);
                      setFormData({ ...formData, groupId: g._id });
                      setShowModal(true);
                    }}
                    className="btn-primary w-full"
                  >
                    Vazifa berish
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Vazifalar</h2>
              <button
                onClick={() => {
                  setFormData({
                    title: '',
                    description: '',
                    lessonNumber: '',
                    deadline: '',
                    groupId: groups[0]?._id || ''
                  });
                  setShowModal(true);
                }}
                className="btn-primary flex items-center gap-2"
              >
                <FileText size={20} />
                Yangi vazifa
              </button>
            </div>

            <div className="grid gap-4">
              {assignments.map((a) => (
                <div key={a._id} className="gradient-card hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                      Dars {a.lessonNumber}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(a.deadline).toLocaleDateString('uz-UZ')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{a.title}</h3>
                  <p className="text-gray-600 mb-3">{a.description}</p>
                  <p className="text-sm text-gray-500">
                    Guruh: {a.groupId?.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Submissions Tab */}
        {activeTab === 'submissions' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Topshiriqlar</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    filterStatus === 'all' ? 'bg-black text-white' : 'bg-gray-200'
                  }`}
                >
                  Hammasi
                </button>
                <button
                  onClick={() => setFilterStatus('submitted')}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    filterStatus === 'submitted' ? 'bg-blue-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  Yangi
                </button>
                <button
                  onClick={() => setFilterStatus('approved')}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    filterStatus === 'approved' ? 'bg-green-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  Tasdiqlangan
                </button>
              </div>
            </div>

            <div className="grid gap-4">
              {filteredSubmissions.map((s) => (
                <div key={s._id} className="gradient-card hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`status-badge ${getStatusColor(s.status)}`}>
                          {getStatusText(s.status)}
                        </span>
                        {s.score && (
                          <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                            {s.score} ball
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-lg mb-1">
                        {s.studentId?.fullName}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {s.assignmentId?.title}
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
                          <p className="text-sm text-gray-700">{s.teacherComment}</p>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => openReviewModal(s)}
                      className="btn-primary ml-4"
                    >
                      <Edit size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
          </div>

          {/* Chat column */}
          <div className="md:col-span-1">
            <div className="flex flex-col h-full gap-4">
              <ChatList onSelect={(chat) => setSelectedChat(chat)} />
              <div className="gradient-card p-0 h-full">
                <ChatWindow chat={selectedChat} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Assignment Modal */}
      {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="gradient-modal max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold mb-6">Yangi Vazifa</h2>
            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Vazifa nomi</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Izoh</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  rows="4"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Dars raqami</label>
                <input
                  type="number"
                  value={formData.lessonNumber}
                  onChange={(e) => setFormData({ ...formData, lessonNumber: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Guruh</label>
                <select
                  value={formData.groupId}
                  onChange={(e) => setFormData({ ...formData, groupId: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Tanlang</option>
                  {groups.map(g => (
                    <option key={g._id} value={g._id}>{g.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Deadline</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  Yaratish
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

      {/* Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold mb-6">Vazifani Tekshirish</h2>
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <p><strong>O'quvchi:</strong> {selectedSubmission?.studentId?.fullName}</p>
              <p><strong>Vazifa:</strong> {selectedSubmission?.assignmentId?.title}</p>
              <a
                href={selectedSubmission?.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {selectedSubmission?.link}
              </a>
            </div>
            <form onSubmit={handleReviewSubmission} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Ball (0-100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.score}
                  onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="reviewing">Ko'rib chiqilmoqda</option>
                  <option value="revision">Qayta ishlash</option>
                  <option value="approved">Tasdiqlangan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Komentar</label>
                <textarea
                  value={formData.teacherComment}
                  onChange={(e) => setFormData({ ...formData, teacherComment: e.target.value })}
                  className="input-field"
                  rows="4"
                  placeholder="O'quvchiga fikr-mulohaza..."
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  Saqlash
                </button>
                <button
                  type="button"
                  onClick={() => setReviewModal(false)}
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
