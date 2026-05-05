import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          P
        </div>
        <h1 className="text-xl font-semibold text-gray-800">ProManage</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-gray-600">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
            <FiUser />
          </div>
          <span className="font-medium">{user?.name} ({user?.role})</span>
        </div>
        <button 
          onClick={logout}
          className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
          title="Logout"
        >
          <FiLogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
