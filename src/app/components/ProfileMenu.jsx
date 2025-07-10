import React from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../utils/auth';

const ProfileMenu = () => {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="relative inline-block text-left">
      <div>
        <button
          type="button"
          className="flex items-center text-gray-700 hover:text-gray-900 focus:outline-none"
          id="menu-button"
          aria-expanded="true"
          aria-haspopup="true"
        >
          <img
            src="/path/to/profile-icon.png"
            alt="Profile"
            className="h-8 w-8 rounded-full"
          />
        </button>
      </div>

      <div className="absolute right-0 z-10 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
        <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
          <p className="block px-4 py-2 text-sm text-gray-700">{user?.username}</p>
          <button
            onClick={() => router.push('/change-password')}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Change Password
          </button>
          <button
            onClick={handleLogout}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileMenu;