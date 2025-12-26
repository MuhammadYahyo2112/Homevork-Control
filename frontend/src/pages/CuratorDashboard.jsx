import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ChatList from '../components/ChatList';
import ChatWindow from '../components/ChatWindow';
import '../styles/gradient-theme.css';

const CuratorDashboard = () => {
  const navigate = useNavigate();
  const [curatorData, setCuratorData] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentStats, setStudentStats] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [newTeacherId, setNewTeacherId] = useState('');
  const [newTeacherGroupId, setNewTeacherGroupId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // If no token, redirect to login immediately
    const token = localStorage.getItem('token');
    if (!token) {
      try { navigate('/login'); } catch (e) { window.location.href = '/login'; }
      return;
    }

    fetchCuratorData();
  }, []);

  const fetchCuratorData = async () => {
    setLoading(true);
    try {
      const response = await api.get('/curators/me');
      const data = response.data;
      // try fetch all teachers and groups for assignment UI (may fail if no permission)
      try {
        const [usersRes, groupsRes] = await Promise.all([
          api.get('/users').catch(() => ({ data: [] })),
          api.get('/groups').catch(() => ({ data: [] }))
        ]);
        const allTeachers = (usersRes.data || []).filter(u => u.role === 'teacher');
        const allGroups = groupsRes.data || [];
        // mark available teachers not already assigned to this curator
        const assignedTeacherIds = (data.teachers || []).map(t => t.teacherId._id || t.teacherId);
        data.availableTeachers = allTeachers.filter(t => !assignedTeacherIds.includes(t._id));
        data.allGroups = allGroups;
      } catch (innerErr) {
        // ignore
      }
      setCuratorData(data);
      setLoading(false);
    } catch (err) {
      // show backend message when available
      const msg = err?.response?.data?.message || err.message || 'Ma\'lumotlarni yuklashda xato';
      setError(msg);
      setLoading(false);
    }
  };

  const fetchStudentStats = async (studentId) => {
    try {
      const response = await api.get(`/curators/student/${studentId}/stats`);
      setStudentStats(response.data);
    } catch (err) {
      console.error('Statistika xato:', err);
    }
  };

  const handleStudentClick = (student) => {
    setSelectedStudent(student);
    fetchStudentStats(student._id);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="gradient-bg min-h-screen flex items-center justify-center">
        <div className="gradient-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gradient-bg min-h-screen flex items-center justify-center">
        <div className="gradient-card p-8">
          <p className="text-red-400 text-xl">{error}</p>
          <div className="mt-4">
            {error === 'Kurator topilmadi' && (
              <>
                <p className="text-white/80 mb-3">Sizning foydalanuvchingiz `curator` rolida bo'lsa, quyidagi tugma orqali o'zingizga kurator profilingizni yaratishingiz mumkin. Agar siz admin bo'lsangiz, Admin panelidan kurator yozuvini yaratishingiz kerak.</p>
                <div className="flex gap-2 mb-3">
                  <button className="btn-gradient-primary" onClick={async () => {
                    try {
                      const res = await api.post('/curators/self');
                      alert(res.data?.message || 'Kurator yaratildi');
                      fetchCuratorData();
                    } catch (e) {
                      alert(e?.response?.data?.message || e.message || 'Xato');
                    }
                  }}>O'zimni kurator qilib yaratish</button>
                  <button className="btn-secondary" onClick={() => {
                    try { navigate('/'); } catch (e) { window.location.href = '/'; }
                  }}>Bosh sahifa</button>
                </div>
              </>
            )}

            <div className="flex gap-2">
              <button className="btn-secondary" onClick={() => { try { navigate('/'); } catch (e) { window.location.href = '/'; } }}>
                Bosh sahifa (majburiy)
              </button>
              <button className="btn-danger" onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); try { navigate('/login'); } catch (e) { window.location.href = '/login'; } }}>
                Chiqish
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gradient-bg min-h-screen p-6">
      <div className="gradient-sparkle"></div>
      <div className="gradient-sparkle"></div>
      
      {/* Header */}
      <div className="gradient-header mb-8 p-6 rounded-3xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-black text-gradient-primary mb-2">
              👨‍🏫 KURATOR PANELI
            </h1>
            <p className="text-white/90 text-lg font-semibold">
              {curatorData?.userId?.fullName}
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/chat')}
              className="btn-gradient-success"
            >
              💬 Barcha Chatlar
            </button>
            <button
              onClick={handleLogout}
              className="btn-gradient-danger"
            >
              🚪 Chiqish
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* O'qituvchilar */}
        <div className="gradient-card p-8 animate-fade-in hover-lift">
          <h2 className="text-3xl font-black text-gradient-gold mb-6">
            🎓 Mening O'qituvchilarim
          </h2>
          <div className="mb-4 flex gap-2">
            <select className="input-field flex-1" value={newTeacherId} onChange={(e) => setNewTeacherId(e.target.value)}>
              <option value="">O'qituvchi tanlang</option>
              {curatorData?.availableTeachers?.map(t => (
                <option key={t._id} value={t._id}>{t.fullName} · @{t.username}</option>
              ))}
            </select>
            <select className="input-field w-48" value={newTeacherGroupId} onChange={(e) => setNewTeacherGroupId(e.target.value)}>
              <option value="">Guruh</option>
              {curatorData?.allGroups?.map(g => (
                <option key={g._id} value={g._id}>{g.name}</option>
              ))}
            </select>
            <button className="btn-gradient-primary" onClick={async () => {
              if (!newTeacherId) return alert('Iltimos o\'qituvchi tanlang');
              try {
                // add teacher to system group if group selected
                if (newTeacherGroupId) await api.post(`/groups/${newTeacherGroupId}/add-teacher`, { teacherId: newTeacherId });
                // add teacher under curator
                await api.post(`/curators/${curatorData._id}/teachers`, { teacherId: newTeacherId, groupIds: newTeacherGroupId ? [newTeacherGroupId] : [] });
                alert('O\'qituvchi qo\'shildi');
                setNewTeacherId(''); setNewTeacherGroupId('');
                fetchCuratorData();
              } catch (err) { console.error(err); alert('Xato'); }
            }}>Qo'sh</button>
          </div>
          <div className="space-y-4 max-h-[600px] overflow-y-auto gradient-scrollbar">
            {curatorData?.teachers?.map((teacher) => (
              <div
                key={teacher.teacherId._id}
                onClick={() => setSelectedTeacher(teacher)}
                className={`p-5 rounded-2xl cursor-pointer transition-all hover-lift ${
                  selectedTeacher?.teacherId._id === teacher.teacherId._id
                    ? 'glass-effect-strong shadow-glow-blue'
                    : 'glass-effect'
                }`}
              >
                <p className="font-bold text-white text-lg">{teacher.teacherId.fullName}</p>
                <p className="text-sm text-white/70">@{teacher.teacherId.username}</p>
                <div className="mt-2">
                  <span className="badge-info text-xs">
                    {teacher.accessibleGroups?.length || 0} guruh
                  </span>
                  <div className="mt-2 flex gap-2">
                    <button className="btn-gradient-success text-sm" onClick={async (e) => {
                      e.stopPropagation();
                      // start private chat with teacher
                      try { const res = await api.post('/chat/create', { memberIds: [teacher.teacherId._id], isGroup: false }); setSelectedChat(res.data); } catch (err) { console.error(err); }
                    }}>Chat</button>
                  </div>
                </div>
              </div>
            ))}
            {(!curatorData?.teachers || curatorData.teachers.length === 0) && (
              <p className="text-white/60 text-center py-10">
                Hozircha o'qituvchilar yo'q
              </p>
            )}
          </div>
        </div>

        {/* Guruhlar */}
        <div className="gradient-card p-8 animate-fade-in hover-lift" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-3xl font-black text-gradient-primary mb-6">
            📚 Guruhlar
          </h2>
          <div className="space-y-4 max-h-[600px] overflow-y-auto gradient-scrollbar">
            {selectedTeacher ? (
              selectedTeacher.accessibleGroups?.map((group) => (
                <div
                  key={group._id}
                  onClick={() => setSelectedGroup(group)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all hover-lift ${
                    selectedGroup?._id === group._id
                      ? 'glass-effect-strong shadow-glow-green'
                      : 'glass-effect'
                  }`}
                >
                  <p className="font-bold text-white text-lg">{group.name}</p>
                  <p className="text-sm text-white/70 mt-1">
                    {group.students?.length || 0} ta o'quvchi
                  </p>
                  <p className="text-xs text-white/50 mt-1">
                    {group.days?.join(', ')} | {group.time}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-white/60 text-center py-10">
                O'qituvchini tanlang
              </p>
            )}
          </div>
        </div>

        {/* O'quvchilar */}
        <div className="gradient-card p-8 animate-fade-in hover-lift" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-3xl font-black text-gradient-success mb-6">
            👨‍🎓 O'quvchilar
          </h2>
          <div className="space-y-4 max-h-[600px] overflow-y-auto gradient-scrollbar">
            {selectedGroup ? (
              selectedGroup.students?.map((student) => (
                <div
                  key={student._id}
                  onClick={() => handleStudentClick(student)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all hover-lift ${
                    selectedStudent?._id === student._id
                      ? 'glass-effect-strong shadow-glow-purple'
                      : 'glass-effect'
                  }`}
                >
                  <p className="font-bold text-white text-lg">{student.fullName}</p>
                  <p className="text-sm text-white/70">@{student.username}</p>
                  <div className="flex gap-2 mt-3">
                    <span className="badge-info">⭐ {student.totalScore || 0}</span>
                    <span className="badge-warning">🪙 {student.coins || 0}</span>
                      <button className="btn-gradient-primary text-sm ml-2" onClick={async (e) => { e.stopPropagation(); try { const res = await api.post('/chat/create', { memberIds: [student._id], isGroup: false }); setSelectedChat(res.data); } catch (err) { console.error(err); } }}>Chat</button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-white/60 text-center py-10">
                Guruhni tanlang
              </p>
            )}
          </div>
        </div>
      </div>
        {/* Chat column */}
        <div className="lg:col-span-1">
          <div className="flex flex-col gap-4 h-full">
            <ChatList onSelect={(c) => setSelectedChat(c)} />
            <div className="gradient-card p-0 h-full">
              <ChatWindow chat={selectedChat} />
            </div>
          </div>
        </div>

      {/* O'quvchi statistikasi */}
      {selectedStudent && studentStats && (
        <div className="gradient-card p-10 animate-scale-in">
          <h2 className="text-4xl font-black text-gradient-gold mb-8">
            📊 {selectedStudent.fullName} - Statistika
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="stat-card-blue">
              <div className="text-5xl mb-3">📝</div>
              <p className="text-white/80 text-sm mb-2 font-semibold">Topshirilgan</p>
              <p className="text-4xl font-black text-white">
                {studentStats.homework.submitted}
              </p>
            </div>

            <div className="stat-card-green">
              <div className="text-5xl mb-3">✅</div>
              <p className="text-white/80 text-sm mb-2 font-semibold">Tekshirilgan</p>
              <p className="text-4xl font-black text-white">
                {studentStats.homework.checked}
              </p>
            </div>

            <div className="stat-card-orange">
              <div className="text-5xl mb-3">🔄</div>
              <p className="text-white/80 text-sm mb-2 font-semibold">Qaytarilgan</p>
              <p className="text-4xl font-black text-white">
                {studentStats.homework.returned}
              </p>
            </div>

            <div className="stat-card-purple">
              <div className="text-5xl mb-3">📅</div>
              <p className="text-white/80 text-sm mb-2 font-semibold">Davomat</p>
              <p className="text-4xl font-black text-white">
                {studentStats.attendance.present}/{studentStats.attendance.total}
              </p>
            </div>
          </div>

          {/* Baholar */}
          {studentStats.grades && studentStats.grades.length > 0 && (
            <div className="glass-effect-strong p-8 rounded-3xl">
              <h3 className="text-3xl font-black text-white mb-6">
                📈 Baholar va Kommentlar
              </h3>
              <div className="space-y-5 max-h-96 overflow-y-auto gradient-scrollbar">
                {studentStats.grades.map((grade, index) => (
                  <div key={index} className="glass-effect p-6 rounded-2xl hover-lift">
                    <div className="flex justify-between items-start mb-3">
                      <p className="font-bold text-white text-lg">
                        {grade.assignmentTitle}
                      </p>
                      <span className="badge-success text-base">
                        {grade.score} ball
                      </span>
                    </div>
                    {grade.comment && (
                      <p className="text-white/80 text-sm mb-3">
                        💬 {grade.comment}
                      </p>
                    )}
                    <div className="flex gap-4 text-xs text-white/60">
                      <span>
                        📤 {new Date(grade.submittedAt).toLocaleDateString('uz-UZ')}
                      </span>
                      {grade.checkedAt && (
                        <span>
                          ✅ {new Date(grade.checkedAt).toLocaleDateString('uz-UZ')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {/* Fixed button to force redirect to login */}
      <button
        onClick={() => {
          try { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login'); }
          catch (e) { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.href = '/login'; }
        }}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl z-50"
        aria-label="Go to login"
      >
        Kirish sahifasi
      </button>
    </div>
  );
};

export default CuratorDashboard;
