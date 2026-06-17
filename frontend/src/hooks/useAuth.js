import { useState, useEffect } from 'react';
import { useAuthStore } from '../context/store';

export const useAuth = () => {
  const [loading, setLoading] = useState(true);
  const { user, token, setAuth, logout } = useAuthStore();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken && !user) {
      // Token exists but user not loaded - in production you'd verify the token
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, []);

  return { user, token, loading, setAuth, logout };
};

export const useAsync = (fn, deps = []) => {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setStatus('pending');

    fn()
      .then(response => {
        if (isMounted) {
          setData(response.data);
          setStatus('success');
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.response?.data?.message || 'An error occurred');
          setStatus('error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, deps);

  return { status, data, error };
};
