import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { setUsers, addUser } from '../store/slices/usersSlice';
import { setGroups } from '../store/slices/groupsSlice';
import api from '../utils/api';
import { 
  LogOut, UserPlus, Users, UserCog, Search 
} from 'lucide-react';

export default function RegistrarDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: users } = useSelector((state) => state.users);
  const { list: groups } = useSelector((state) => state.groups);

  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    // Parent data
    parentFullName: '',
    parentUsername: '',
    parentPassword: '',
    // Student data
    studentFullName: '',
    studentUsername: '',
    studentPassword: '',
    groupId: '',
    role: 'student' // or parent
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, groupsRes] = await Promise.all([
        api.get('/users'),
        api.get('/groups')
      ]);
      dispatch(setUsers(usersRes.data));
      dispatch(setGroups(groupsRes.data));
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      if (formData.role === 'parent') {
        // First create student
        const studentResponse = await api.post('/users', {
          fullName: formData.studentFullName,
          username: formData.studentUsername,
          password: formData.studentPassword,
          role: 'student',
          groupId: formData.groupId
        });

        // Then create parent with child reference
        const parentResponse = await api.post('/users', {
          fullName: formData.parentFullName,
          username: formData.parentUsername,
          password: formData.parentPassword,
          role: 'parent',
          childId: studentResponse.data.user.id
        });

        alert('Ota-ona va o\'quvchi muvaffaqiyatli yaratildi!');
      } else {
        // Create only student or teacher
        await api.post('/users', {
          fullName: formData.studentFullName,
          username: formData.studentUsername,
          password: formData.studentPassword,
          role: formData.role,
          groupId: formData.groupId || null
        });
        alert('Foydalanuvchi muvaffaqiyatli yaratildi!');
      }

      setShowModal(false);
      fetchData();
      resetForm();
    } catch (error) {
      alert(error.response?.data?.message || 'Xatolik yuz berdi');
    }
  };

  const resetForm = () => {
    setFormData({
      parentFullName: '',
      parentUsername: '',
      parentPassword: '',
      studentFullName: '',
      studentUsername: '',
      studentPassword: '',
      groupId: '',
      role: 'student'
    });
  };

  const filteredUsers = users.filter(u => 
    u.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const students = users.filter(u => u.role === 'student');
  const parents = users.filter(u => u.role === 'parent');
  const teachers = users.filter(u => u.role === 'teacher');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <UserCog size={32} />
            <div>
              <h1 className="text-2xl font-bold">Ro'yxatga Oluvchi Paneli</h1>
              <p className="text-sm text-gray-300">Xush kelibsiz, {user?.fullName}</p>
            </div>
          </div>
          <button onClick={() => dispatch(logout())} className="btn-danger flex items-center gap-2">
            <LogOut size={20} />
            Chiqish
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="bg-white border-b py-6">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-green-500" size={32} />
              <p className="text-3xl font-bold text-black">{students.length}</p>
              <p className="text-gray-600">O'quvchilar</p>
            </div>
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-blue-500" size={32} />
              <p className="text-3xl font-bold text-black">{teachers.length}</p>
              <p className="text-gray-600">O'qituvchilar</p>
            </div>
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-purple-500" size={32} />
              <p className="text-3xl font-bold text-black">{parents.length}</p>
              <p className="text-gray-600">Ota-onalar</p>
            </div>
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-orange-500" size={32} />
              <p className="text-3xl font-bold text-black">{groups.length}</p>
              <p className="text-gray-600">Guruhlar</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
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
          <div className="flex gap-3">
            <button
              onClick={() => {
                resetForm();
                setFormData({ ...formData, role: 'student' });
                setShowModal(true);
              }}
              className="btn-primary flex items-center gap-2"
            >
              <UserPlus size={20} />
              O'quvchi qo'shish
            </button>
            <button
              onClick={() => {
                resetForm();
                setFormData({ ...formData, role: 'parent' });
                setShowModal(true);
              }}
              className="btn-primary flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
            >
              <UserPlus size={20} />
              Ota-ona qo'shish
            </button>
          </div>
        </div>

        {/* Users List */}
        <div className="grid gap-4">
          {filteredUsers.map((u) => (
            <div key={u._id} className="card flex items-center justify-between hover:shadow-xl transition-shadow">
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
                  <h3 className="font-bold text-lg">{u.fullName}</h3>
                  <p className="text-sm text-gray-500">@{u.username}</p>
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
                      <span className="status-badge bg-gray-100 text-gray-800">
                        {u.groupId.name}
                      </span>
                    )}
                    {u.role === 'parent' && u.childId && (
                      <span className="status-badge bg-purple-50 text-purple-700">
                        Farzandi: {u.childId.fullName}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-bold mb-6">
              {formData.role === 'parent' ? 'Ota-ona va O\'quvchi Qo\'shish' : 'O\'quvchi Qo\'shish'}
            </h2>

            <form onSubmit={handleCreateUser} className="space-y-6">
              {/* Student Form */}
              <div className="border-2 border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-bold mb-4">
                  {formData.role === 'parent' ? 'Farzand Ma\'lumotlari' : 'O\'quvchi Ma\'lumotlari'}
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Ism Familiya</label>
                    <input
                      type="text"
                      value={formData.studentFullName}
                      onChange={(e) => setFormData({ ...formData, studentFullName: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Username</label>
                    <input
                      type="text"
                      value={formData.studentUsername}
                      onChange={(e) => setFormData({ ...formData, studentUsername: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Parol</label>
                    <input
                      type="password"
                      value={formData.studentPassword}
                      onChange={(e) => setFormData({ ...formData, studentPassword: e.target.value })}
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
                    >
                      <option value="">Guruhsiz</option>
                      {groups.map(g => (
                        <option key={g._id} value={g._id}>{g.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Parent Form */}
              {formData.role === 'parent' && (
                <div className="border-2 border-purple-200 rounded-lg p-4">
                  <h3 className="text-lg font-bold mb-4">Ota-ona Ma'lumotlari</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Ism Familiya</label>
                      <input
                        type="text"
                        value={formData.parentFullName}
                        onChange={(e) => setFormData({ ...formData, parentFullName: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Username</label>
                      <input
                        type="text"
                        value={formData.parentUsername}
                        onChange={(e) => setFormData({ ...formData, parentUsername: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Parol</label>
                      <input
                        type="password"
                        value={formData.parentPassword}
                        onChange={(e) => setFormData({ ...formData, parentPassword: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>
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
          </div>
        </div>
      )}
    </div>
  );
}
