import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { loginWithGoogle } from './googleDrive';

export default function LoginScreen({ onSuccess }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const email = await loginWithGoogle();
      sessionStorage.setItem('docgen_auth_email', email);
      onSuccess(email);
    } catch (err) {
      setError(err.message || 'Ошибка авторизации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-sm w-full text-center space-y-5">
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Генератор документов</h1>
          <p className="text-sm text-slate-500 mt-1">Доступ разрешен только владельцу</p>
        </div>
        {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-lg transition cursor-pointer"
        >
          {loading ? 'Проверка...' : 'Войти через Google'}
        </button>
      </div>
    </div>
  );
}
