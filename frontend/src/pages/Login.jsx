import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/slices/authSlice';
import api from '../utils/api';
import { 
  LogIn, BookOpen, Eye, EyeOff, UserPlus, Users, 
  GraduationCap, User, Baby
} from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Registration states
  const [regFullName, setRegFullName] = useState('');
  const [regRole, setRegRole] = useState('student');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regChildName, setRegChildName] = useState('');
  const [regChildUsername, setRegChildUsername] = useState('');
  const [regChildPassword, setRegChildPassword] = useState('');
  const [regGroupId, setRegGroupId] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);
  
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      
      const response = await api.post('/auth/login', { username, password });
      dispatch(loginSuccess(response.data));
    } catch (err) {
      setError(err.response?.data?.message || 'Login yoki parol noto\'g\'ri');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = {
        fullName: regFullName,
        role: regRole
      };

      if (regUsername) data.desiredUsername = regUsername;
      if (regPassword) data.desiredPassword = regPassword;

      if (regRole === 'parent') {
        data.childName = regChildName;
        data.childUsername = regChildUsername;
        data.childPassword = regChildPassword;
      }

      if (regGroupId) {
        data.groupId = regGroupId;
      }

      await api.post('/telegram/register', data);
      setRegSuccess(true);
      setTimeout(() => {
        setIsLogin(true);
        setRegSuccess(false);
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background Circles */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-40 top-10 left-10 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-30 bottom-10 right-10 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="hidden lg:block text-white space-y-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="gradient-card p-6 rounded-2xl shadow-2xl">
                <BookOpen size={64} className="text-white" />
              </div>
              <div>
                <h1 className="text-6xl font-black">Homework</h1>
                <h2 className="text-6xl font-black text-white">Control</h2>
              </div>
            </div>

            <div className="space-y-6">
              <div className="gradient-card backdrop-blur-lg border border-white border-opacity-10 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="gradient-card p-3 rounded-xl">
                    <GraduationCap className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold">Davomat Tizimi</h3>
                </div>
                <p className="text-gray-300">Har bir darsda avtomatik davomat yoziladi va hisobotlar shakllanadi</p>
              </div>

              <div className="gradient-card backdrop-blur-lg border border-white border-opacity-10 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="gradient-card p-3 rounded-xl">
                    <Users className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold">4 ta Rol</h3>
                </div>
                <p className="text-gray-300">Admin, O'qituvchi, O'quvchi va Ota-ona panellari</p>
              </div>
            </div>
          </div>

          {/* Right Side - Login/Register Form */}
          <div className="gradient-card rounded-3xl shadow-2xl p-8 lg:p-12">
            {/* Logo for mobile */}
                <div className="lg:hidden text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="bg-black p-3 rounded-2xl">
                  <BookOpen size={32} className="text-white" />
                </div>
                <h1 className="text-3xl font-black">Homework<span className="text-gray-600">Control</span></h1>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b-2 border-gray-200 mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 font-bold transition-all ${
                  isLogin
                    ? 'text-black border-b-4 border-black -mb-0.5'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <LogIn className="inline mr-2" size={20} />
                Kirish
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 font-bold transition-all ${
                  !isLogin
                    ? 'text-black border-b-4 border-black -mb-0.5'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <UserPlus className="inline mr-2" size={20} />
                Ro'yxatdan o'tish
              </button>
            </div>

            {/* Login Form */}
            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">
                    Foydalanuvchi nomi
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all"
                    placeholder="username"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">
                    Parol
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border-2 border-red-500 text-red-700 px-4 py-3 rounded-xl">
                    <p className="text-sm font-semibold">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Yuklanmoqda...
                    </>
                  ) : (
                    <>
                      <LogIn size={20} />
                      Kirish
                    </>
                  )}
                </button>

                <div className="text-center text-sm text-gray-500 mt-4">
                  Demo: admin123 / admin123
                </div>
              </form>
            ) : (
              /* Registration Form */
              <form onSubmit={handleRegister} className="space-y-6">
                {regSuccess ? (
                  <div className="bg-green-50 border-2 border-green-500 text-green-700 px-6 py-8 rounded-xl text-center">
                    <div className="text-4xl mb-4">✅</div>
                    <h3 className="text-xl font-bold mb-2">Muvaffaqiyatli!</h3>
                    <p>So'rovingiz adminga yuborildi. Telegram botdan javob kutib turing.</p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">
                        Ism Familiya
                      </label>
                      <input
                        type="text"
                        value={regFullName}
                        onChange={(e) => setRegFullName(e.target.value)}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none"
                        placeholder="Abdullayev Umid"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">Istalgan username</label>
                      <input value={regUsername} onChange={(e) => setRegUsername(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none" placeholder="username123" />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">Istalgan parol</label>
                      <input type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none" placeholder="••••••••" />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">
                        Kim siz?
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <button
                          type="button"
                          onClick={() => setRegRole('teacher')}
                          className={`py-4 rounded-xl font-bold transition-all ${
                            regRole === 'teacher'
                              ? 'bg-black text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <GraduationCap className="inline mr-1" size={20} />
                          O'qituvchi
                        </button>
                        <button
                          type="button"
                          onClick={() => setRegRole('student')}
                          className={`py-4 rounded-xl font-bold transition-all ${
                            regRole === 'student'
                              ? 'bg-black text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <User className="inline mr-1" size={20} />
                          O'quvchi
                        </button>
                        <button
                          type="button"
                          onClick={() => setRegRole('parent')}
                          className={`py-4 rounded-xl font-bold transition-all ${
                            regRole === 'parent'
                              ? 'bg-black text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <Baby className="inline mr-1" size={20} />
                          Ota-ona
                        </button>
                      </div>
                    </div>

                    {regRole === 'parent' && (
                      <div className="border-2 border-gray-200 rounded-xl p-4 space-y-4">
                        <h4 className="font-bold text-gray-700">Farzand ma'lumotlari</h4>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-gray-700">
                            Farzand ism familyasi
                          </label>
                          <input
                            type="text"
                            value={regChildName}
                            onChange={(e) => setRegChildName(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none"
                            placeholder="Abdullayev Ali"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-gray-700">
                            Farzand username
                          </label>
                          <input
                            type="text"
                            value={regChildUsername}
                            onChange={(e) => setRegChildUsername(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none"
                            placeholder="ali123"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-gray-700">
                            Farzand paroli
                          </label>
                          <input
                            type="password"
                            value={regChildPassword}
                            onChange={(e) => setRegChildPassword(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none"
                            placeholder="••••••••"
                            required
                          />
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="bg-red-50 border-2 border-red-500 text-red-700 px-4 py-3 rounded-xl">
                        <p className="text-sm font-semibold">{error}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50"
                    >
                      {loading ? 'Yuborilmoqda...' : 'Ro\'yxatdan o\'tish'}
                    </button>

                    <p className="text-sm text-gray-500 text-center">
                      So'rovingiz Telegram botga yuboriladi va admin tasdiqlashini kutib turing.
                    </p>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}
