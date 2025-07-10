import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { getToken } from '../utils/auth';

const ProtectedRoute = ({ children }) => {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  return children;
};

export default ProtectedRoute;