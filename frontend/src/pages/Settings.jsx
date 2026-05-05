import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  FiUser, FiMail, FiShield, FiSettings, FiGlobe, 
  FiLock, FiBell, FiInfo, FiChevronRight 
} from 'react-icons/fi';

const SettingsSection = ({ icon, title, children }) => (
  <div className="p-6">
    <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
      {icon} {title}
    </h3>
    {children}
  </div>
);

const Settings = () => {
  const { user } = useContext(AuthContext);
  const [language, setLanguage] = useState('English');

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl pb-12">
      <div>
        <h2 className="text-3xl font-bold text-gray-800">Settings</h2>
        <p className="text-gray-500 text-lg">Manage your workspace preferences and account security.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50 overflow-hidden">
        {/* Profile Section */}
        <SettingsSection icon={<FiUser className="text-brand-600" />} title="Personal Profile">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white shadow-sm">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-800">{user?.name}</h4>
              <p className="text-gray-500 capitalize">{user?.role} Account</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
              <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-700 flex items-center gap-3 border border-transparent hover:border-gray-200 transition-all">
                <FiMail className="text-gray-400" /> {user?.email}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Account Role</label>
              <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-700 flex items-center gap-3 border border-transparent hover:border-gray-200 transition-all">
                <FiShield className="text-gray-400" /> {user?.role}
              </div>
            </div>
          </div>
        </SettingsSection>

        {/* Preferences Section */}
        <SettingsSection icon={<FiGlobe className="text-blue-500" />} title="Language & Region">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-transparent hover:border-gray-200 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">🇺🇸</div>
              <div>
                <p className="font-semibold text-gray-800">Display Language</p>
                <p className="text-sm text-gray-500">{language} (US)</p>
              </div>
            </div>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent font-medium text-brand-600 outline-none cursor-pointer"
            >
              <option value="English">Change</option>
              <option value="Spanish">Español</option>
              <option value="French">Français</option>
            </select>
          </div>
        </SettingsSection>

        {/* Privacy & Safety */}
        <SettingsSection icon={<FiLock className="text-purple-500" />} title="Privacy & Safety">
          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
              <div>
                <p className="font-semibold text-gray-800">Profile Visibility</p>
                <p className="text-sm text-gray-500">Make your profile visible to team members</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-brand-600 rounded" />
            </label>
            <label className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
              <div>
                <p className="font-semibold text-gray-800">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500">Secure your account with 2FA</p>
              </div>
              <FiChevronRight className="text-gray-400" />
            </label>
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection icon={<FiBell className="text-yellow-500" />} title="Notifications">
          <div className="space-y-3">
            {['Email Notifications', 'Browser Alerts', 'Mobile Push'].map((type) => (
              <label key={type} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="font-semibold text-gray-800">{type}</span>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                </div>
              </label>
            ))}
          </div>
        </SettingsSection>

        {/* About Section */}
        <SettingsSection icon={<FiInfo className="text-gray-500" />} title="About App">
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center sm:text-left">
            <h4 className="text-lg font-bold text-gray-800 mb-1">Project Management Suite</h4>
            <p className="text-gray-500 mb-4">Version 2.4.0 (Build 582)</p>
            <p className="text-sm text-gray-600 leading-relaxed max-w-lg mb-6">
              A premium project management platform designed for elite teams to orchestrate 
              complex workflows with precision and style. Powered by high-performance 
              architectures and modern design principles.
            </p>
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
              <button className="text-sm font-bold text-brand-600 hover:underline">Release Notes</button>
              <button className="text-sm font-bold text-brand-600 hover:underline">Terms of Service</button>
              <button className="text-sm font-bold text-brand-600 hover:underline">Privacy Policy</button>
            </div>
          </div>
        </SettingsSection>
      </div>
    </div>
  );
};

export default Settings;
