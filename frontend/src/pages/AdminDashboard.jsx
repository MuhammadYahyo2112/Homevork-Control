import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { setUsers, addUser, deleteUser } from '../store/slices/usersSlice';
import { setGroups, addGroup, deleteGroup } from '../store/slices/groupsSlice';
import { setAssignments, addAssignment, deleteAssignment } from '../store/slices/assignmentsSlice';
import api from '../utils/api';
import { 
  LogOut, Users, BookOpen, FileText, UserPlus, 
  Trash2, Edit, Search, Award, UserCog 
} from 'lucide-react';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: users } = useSelector((state) => state.users);
  const { list: groups } = useSelector((state) => state.groups);
  const { list: assignments } = useSelector((state) => state.assignments);

  const [activeTab, setActiveTab] = useState('users');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    password: '',
    role: 'student',
    groupId: '',
    childId: '',
    groupName: '',
    days: [],
    time: '',
    teacherIds: [],
    curatorTeacherId: '',
    curatorGroupId: '',
    title: '',
    description: '',
    lessonNumber: '',
    deadline: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, groupsRes, assignmentsRes] = await Promise.all([
        api.get('/users'),
        api.get('/groups'),
        api.get('/assignments')
      ]);
      dispatch(setUsers(usersRes.data));
      dispatch(setGroups(groupsRes.data));
      dispatch(setAssignments(assignmentsRes.data));
    } catch (error) {
      console.error('Ma\'lumotlarni yuklashda xato:', error);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const openModal = (type, data = null) => {
    setModalType(type);
    if (data) {
      setFormData({ ...formData, ...data });
    } else {
      setFormData({
        fullName: '',
        username: '',
        password: '',
        role: 'student',
        groupId: '',
        childId: '',
        groupName: '',
        days: [],
        time: '',
        teacherId: '',
        teacherIds: [],
        curatorTeacherId: '',
        curatorGroupId: '',
        addTeacherId: '',
        title: '',
        description: '',
        lessonNumber: '',
        deadline: ''
      });
    }
    setShowModal(true);
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const userData = {
        fullName: formData.fullName,
        username: formData.username,
        password: formData.password,
        role: formData.role,
      };

      if (formData.role === 'student' || formData.role === 'teacher') {
        userData.groupId = formData.groupId || null;
      }

      if (formData.role === 'parent') {
        userData.childId = formData.childId;
      }

      const response = await api.post('/users', userData);
      dispatch(addUser(response.data.user));

      // If creating a curator, also create curator entry and optionally attach a teacher->group
      if (formData.role === 'curator') {
        try {
          // create curator record
          const curatorRes = await api.post('/curators', { userId: response.data.user.id || response.data.user._id });
          const curatorId = curatorRes.data?.curator?._id || curatorRes.data?.curator?.id;

          const teacherId = formData.curatorTeacherId;
          const groupId = formData.curatorGroupId;

          if (teacherId && groupId) {
            // ensure teacher is added to the group first
            await api.post(`/groups/${groupId}/add-teacher`, { teacherId });

            // attach teacher under curator with accessible group
            if (curatorId) {
              await api.post(`/curators/${curatorId}/teachers`, { teacherId, groupIds: [groupId] });
            }
          }
        } catch (err) {
          console.error('Kurator yaratishda xato', err);
        }
      }

      setShowModal(false);
      alert('Foydalanuvchi yaratildi!');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Xatolik yuz berdi');
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Rostdan ham o\'chirmoqchimisiz?')) {
      try {
        await api.delete(`/users/${id}`);
        dispatch(deleteUser(id));
        alert('Foydalanuvchi o\'chirildi!');
      } catch (error) {
        alert('Xatolik yuz berdi');
      }
    }
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.groupName,
        days: formData.days,
        time: formData.time,
        teacherIds: formData.teacherIds && formData.teacherIds.length ? formData.teacherIds : (formData.teacherId ? [formData.teacherId] : [])
      };

      const response = await api.post('/groups', payload);
      dispatch(addGroup(response.data));
      setShowModal(false);
      alert('Guruh yaratildi!');
      fetchData();
    } catch (error) {
      alert('Xatolik yuz berdi');
    }
  };

  const handleDeleteGroup = async (id) => {
    if (window.confirm('Rostdan ham o\'chirmoqchimisiz?')) {
      try {
        await api.delete(`/groups/${id}`);
        dispatch(deleteGroup(id));
        alert('Guruh o\'chirildi!');
      } catch (error) {
        alert('Xatolik yuz berdi');
      }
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

  const handleDeleteAssignment = async (id) => {
    if (window.confirm('Rostdan ham o\'chirmoqchimisiz?')) {
      try {
        await api.delete(`/assignments/${id}`);
        dispatch(deleteAssignment(id));
        alert('Vazifa o\'chirildi!');
      } catch (error) {
        alert('Xatolik yuz berdi');
      }
    }
  };

  const handleDaysChange = (day) => {
    if (formData.days.includes(day)) {
      setFormData({
        ...formData,
        days: formData.days.filter(d => d !== day)
      });
    } else {
      setFormData({
        ...formData,
        days: [...formData.days, day]
      });
    }
  };

  const filteredUsers = users.filter(u => 
    u.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const teachers = users.filter(u => u.role === 'teacher');
  const students = users.filter(u => u.role === 'student');

  // Move student state
  const [moveStudentId, setMoveStudentId] = useState('');
  const [moveToGroupId, setMoveToGroupId] = useState('');
  // Per-user inline selections for quick actions
  const [userGroupSelections, setUserGroupSelections] = useState({});
  const [teacherAddSelections, setTeacherAddSelections] = useState({});

  return (
    <div className="admin-gradient-bg min-h-screen text-white relative overflow-hidden">
      {/* Header */}
      <header className="gradient-header text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={32} />
            <div>
              <h1 className="text-2xl font-bold">Admin Panel</h1>
              <p className="text-sm text-gray-300">Xush kelibsiz, {user?.fullName}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn-danger flex items-center gap-2">
            <LogOut size={20} />
            Chiqish
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white/6 border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-4">
            <button
                onClick={() => setActiveTab('users')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'users'
                    ? 'text-white border-b-4 border-white/20 -mb-0.5'
                    : 'text-white/70 hover:text-white'
                }`}
              >
              <Users className="inline mr-2" size={20} />
              Foydalanuvchilar
            </button>
            <button
                onClick={() => setActiveTab('groups')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'groups'
                    ? 'text-white border-b-4 border-white/20 -mb-0.5'
                    : 'text-white/70 hover:text-white'
                }`}
              >
              <Award className="inline mr-2" size={20} />
              Guruhlar
            </button>
            <button
                onClick={() => setActiveTab('assignments')}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === 'assignments'
                    ? 'text-white border-b-4 border-white/20 -mb-0.5'
                    : 'text-white/70 hover:text-white'
                }`}
              >
              <FileText className="inline mr-2" size={20} />
              Vazifalar
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Qidirish..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <button
                onClick={() => openModal('user')}
                className="btn-primary flex items-center gap-2"
              >
                <UserPlus size={20} />
                Yangi foydalanuvchi
              </button>
            </div>

            <div className="grid gap-4">
              {filteredUsers.map((u) => (
                <div key={u._id} className="gradient-card rounded-xl p-4 flex items-center justify-between hover:shadow-2xl transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                      u.role === 'admin' ? 'bg-black' :
                      u.role === 'teacher' ? 'bg-blue-500' :
                      u.role === 'student' ? 'bg-green-500' :
                      u.role === 'parent' ? 'bg-purple-500' :
                      'bg-orange-500'
                    }`}>
                      {u.fullName?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white">{u.fullName}</h3>
                      <p className="text-sm text-white/80">@{u.username}</p>
                      <div className="flex gap-2 mt-1">
                        <span className={`status-badge ${
                          u.role === 'admin' ? 'bg-black text-white' :
                          u.role === 'teacher' ? 'bg-blue-100 text-blue-800' :
                          u.role === 'student' ? 'bg-green-100 text-green-800' :
                          u.role === 'parent' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {u.role === 'admin' ? 'Admin' :
                           u.role === 'teacher' ? 'O\'qituvchi' :
                           u.role === 'student' ? 'O\'quvchi' :
                           u.role === 'parent' ? 'Ota-ona' :
                           'Ro\'yxatga oluvchi'}
                        </span>
                        {u.groupId && (
                          <span className="status-badge bg-white/8 text-white/90">
                            {u.groupId.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    {/* Inline controls for students: move to another group */}
                    {u.role === 'student' && (
                      <div className="flex items-center gap-2">
                        <select
                          className="input-field"
                          value={userGroupSelections[u._id] || ''}
                          onChange={(e) => setUserGroupSelections({ ...userGroupSelections, [u._id]: e.target.value })}
                        >
                          <option value="">Guruh tanlang</option>
                          {groups.map(g => (
                            <option key={g._id} value={g._id}>{g.name}</option>
                          ))}
                        </select>
                        <button
                          className="btn-gradient-primary"
                          onClick={async () => {
                            const newGroupId = userGroupSelections[u._id];
                            if (!newGroupId) return alert("Iltimos guruh tanlang");
                            try {
                              await api.post(`/users/${u._id}/change-group`, { newGroupId });
                              alert('O\'quvchi guruhga ko\'chirildi');
                              fetchData();
                            } catch (err) { console.error(err); alert('Xatolik yuz berdi'); }
                          }}
                        >Ko'chirish</button>
                      </div>
                    )}

                    {/* Inline controls for teachers: add/remove groups */}
                    {u.role === 'teacher' && (
                      <div className="flex items-center gap-2">
                        <select
                          className="input-field"
                          value={teacherAddSelections[u._id] || ''}
                          onChange={(e) => setTeacherAddSelections({ ...teacherAddSelections, [u._id]: e.target.value })}
                        >
                          <option value="">Guruh qo'shish</option>
                          {groups.map(g => (
                            <option key={g._id} value={g._id}>{g.name}</option>
                          ))}
                        </select>
                        <button
                          className="btn-gradient-primary"
                          onClick={async () => {
                            const groupId = teacherAddSelections[u._id];
                            if (!groupId) return alert('Iltimos guruh tanlang');
                            try {
                              await api.post(`/users/${u._id}/add-group`, { groupId });
                              alert('Guruh qo\'shildi');
                              fetchData();
                            } catch (err) { console.error(err); alert('Xatolik yuz berdi'); }
                          }}
                        >Qo'sh</button>
                      </div>
                    )}

                    {/* Show teacher's current groups with remove action */}
                    {u.role === 'teacher' && (
                      <div className="flex gap-2 items-center">
                        {(groups.filter(g => (g.teacherIds || []).some(t => (t._id ? t._id.toString() : t.toString()) === u._id))).map(g => (
                          <div key={g._id} className="px-3 py-1 bg-white/6 rounded-full flex items-center gap-2">
                            <span className="text-sm">{g.name}</span>
                            <button onClick={async () => { try { await api.delete(`/users/${u._id}/remove-group/${g._id}`); alert('Guruh olib tashlandi'); fetchData(); } catch (err) { console.error(err); alert('Xatolik yuz berdi'); } }} className="text-red-400">x</button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Delete button for non-admins */}
                    {u.role !== 'admin' && (
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        className="p-2 text-accent hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Groups Tab */}
        {activeTab === 'groups' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Guruhlar</h2>
              <button
                onClick={() => openModal('group')}
                className="btn-primary flex items-center gap-2"
              >
                <UserPlus size={20} />
                Yangi guruh
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((g) => (
                <div key={g._id} className="gradient-card rounded-xl p-4 hover:shadow-2xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-white">{g.name}</h3>
                      <p className="text-sm text-white/80">
                        O'qituvchi: {g.teacherIds && g.teacherIds.length ? g.teacherIds.map(t => t.fullName).join(', ') : 'Biriktirilmagan'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteGroup(g._id)}
                      className="text-accent hover:bg-red-50 p-2 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <select className="input-field w-full" onChange={(e) => setFormData({ ...formData, addTeacherId: e.target.value })}>
                      <option value="">O'qituvchi qo'shish</option>
                      {teachers.map(t => (
                        <option key={t._id} value={t._id}>{t.fullName}</option>
                      ))}
                    </select>
                    <button className="btn-gradient-primary" onClick={async () => {
                      const teacherId = formData.addTeacherId;
                      if (!teacherId) return alert('O\'qituvchi tanlang');
                      try {
                        await api.post(`/groups/${g._id}/add-teacher`, { teacherId });
                        alert('O\'qituvchi qo\'shildi');
                        fetchData();
                      } catch (err) { alert('Xatolik'); }
                    }}>Qo'sh</button>
                  </div>
                  {g.teacherIds && g.teacherIds.length > 0 && (
                    <div className="mt-2 flex gap-2 flex-wrap">
                      {g.teacherIds.map(t => (
                        <div key={t._id} className="px-3 py-1 bg-white/6 rounded-full flex items-center gap-2">
                          <span className="text-sm">{t.fullName}</span>
                          <button onClick={async () => { try { await api.post(`/groups/${g._id}/remove-teacher`, { teacherId: t._id }); alert('O\'qituvchi olib tashlandi'); fetchData(); } catch (err) { alert('Xatolik'); } }} className="text-red-500">x</button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Kunlar:</strong> {g.days?.join(', ')}
                    </p>
                    <p>
                      <strong>Vaqt:</strong> {g.time}
                    </p>
                    <p>
                      <strong>O'quvchilar soni:</strong> {g.students?.length || 0}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Move student UI */}
            <div className="mt-8 gradient-card p-4 rounded-xl">
              <h3 className="text-lg font-bold mb-3 text-white">O'quvchini guruhga ko'chirish</h3>
              <div className="flex gap-3 items-center">
                <select className="input-field flex-1" value={moveStudentId} onChange={(e) => setMoveStudentId(e.target.value)}>
                  <option value="">O'quvchi tanlang</option>
                  {students.map(s => (
                    <option key={s._id} value={s._id}>{s.fullName}</option>
                  ))}
                </select>

                <select className="input-field flex-1" value={moveToGroupId} onChange={(e) => setMoveToGroupId(e.target.value)}>
                  <option value="">Guruh tanlang</option>
                  {groups.map(g => (
                    <option key={g._id} value={g._id}>{g.name}</option>
                  ))}
                </select>

                <button className="btn-gradient-primary" onClick={async () => {
                  if (!moveStudentId || !moveToGroupId) return alert("Iltimos o'quvchi va guruhni tanlang");
                  try {
                    await api.post('/groups/move-student', { studentId: moveStudentId, toGroupId: moveToGroupId });
                    alert("O'quvchi muvaffaqiyatli ko'chirildi");
                    fetchData();
                  } catch (err) { console.error(err); alert('Xatolik yuz berdi'); }
                }}>Ko'chirish</button>
              </div>
            </div>
          </div>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Vazifalar</h2>
              <button
                onClick={() => openModal('assignment')}
                className="btn-primary flex items-center gap-2"
              >
                <FileText size={20} />
                Yangi vazifa
              </button>
            </div>

            <div className="grid gap-4">
              {assignments.map((a) => (
                <div key={a._id} className="gradient-card rounded-xl p-4 hover:shadow-2xl transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                          Dars {a.lessonNumber}
                        </span>
                        <span className="text-sm text-white/70">
                          {new Date(a.deadline).toLocaleDateString('uz-UZ')}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-white">{a.title}</h3>
                      <p className="text-white/80 mb-3">{a.description}</p>
                      <p className="text-sm text-white/70">
                        Guruh: {a.groupId?.name || 'Noma\'lum'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteAssignment(a._id)}
                      className="text-accent hover:bg-red-50 p-2 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center pt-20 pb-8 z-50">
          <div className="gradient-card rounded-xl max-w-xl w-full max-h-[80vh] overflow-y-auto p-4">
            <h2 className="text-xl font-semibold mb-4 text-white">
              {modalType === 'user' && 'Yangi foydalanuvchi'}
              {modalType === 'group' && 'Yangi guruh'}
              {modalType === 'assignment' && 'Yangi vazifa'}
            </h2>

            {/* User Form */}
            {modalType === 'user' && (
              <form onSubmit={handleCreateUser} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Ism Familiya</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Username</label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Parol</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Rol</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="input-field"
                  >
                    <option value="student">O'quvchi</option>
                    <option value="teacher">O'qituvchi</option>
                    <option value="parent">Ota-ona</option>
                    <option value="registrar">Ro'yxatga oluvchi</option>
                    <option value="admin">Admin</option>
                    <option value="curator">Kurator</option>
                  </select>
                </div>

                {(formData.role === 'student' || formData.role === 'teacher') && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Guruh</label>
                    <select
                      value={formData.groupId}
                      onChange={(e) => setFormData({ ...formData, groupId: e.target.value })}
                      className="input-field"
                    >
                      <option value="">Guruhsiz</option>
                      {groups.map(g => (
                        <option key={g._id} value={g._id}>{g.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                {formData.role === 'curator' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Kuratorga biriktiriladigan o'qituvchi</label>
                      <select
                        value={formData.curatorTeacherId}
                        onChange={(e) => setFormData({ ...formData, curatorTeacherId: e.target.value })}
                        className="input-field"
                      >
                        <option value="">O'qituvchi tanlang (ixtiyoriy)</option>
                        {teachers.map(t => (
                          <option key={t._id} value={t._id}>{t.fullName}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">O'qituvchini biriktirish uchun guruh</label>
                      <select
                        value={formData.curatorGroupId}
                        onChange={(e) => setFormData({ ...formData, curatorGroupId: e.target.value })}
                        className="input-field"
                      >
                        <option value="">Guruh tanlang (ixtiyoriy)</option>
                        {groups.map(g => (
                          <option key={g._id} value={g._id}>{g.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {formData.role === 'parent' && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Farzandi</label>
                    <select
                      value={formData.childId}
                      onChange={(e) => setFormData({ ...formData, childId: e.target.value })}
                      className="input-field"
                      required
                    >
                      <option value="">Tanlang</option>
                      {students.map(s => (
                        <option key={s._id} value={s._id}>
                          {s.fullName} ({s.username})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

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
            )}

            {/* Group Form */}
            {modalType === 'group' && (
              <form onSubmit={handleCreateGroup} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Guruh nomi</label>
                  <input
                    type="text"
                    value={formData.groupName}
                    onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Dars kunlari</label>
                  <div className="flex flex-wrap gap-2">
                    {['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'].map(day => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleDaysChange(day)}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                          formData.days.includes(day)
                            ? 'bg-black text-white'
                            : 'bg-gray-200 text-black hover:bg-gray-300'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Vaqt</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">O'qituvchilar (bir nechta tanlash mumkin)</label>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-auto p-2 border rounded-md bg-white/5">
                    {teachers.map(t => (
                      <label key={t._id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.teacherIds?.includes(t._id)}
                          onChange={(e) => {
                            const arr = formData.teacherIds ? [...formData.teacherIds] : [];
                            if (e.target.checked) {
                              if (!arr.includes(t._id)) arr.push(t._id);
                            } else {
                              const idx = arr.indexOf(t._id);
                              if (idx > -1) arr.splice(idx, 1);
                            }
                            setFormData({ ...formData, teacherIds: arr });
                          }}
                        />
                        <span className="text-sm">{t.fullName}</span>
                      </label>
                    ))}
                  </div>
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
            )}

            {/* Assignment Form */}
            {modalType === 'assignment' && (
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
            )}
          </div>
        </div>
      )}
    </div>
  );
}
