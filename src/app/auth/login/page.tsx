"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore(state => state.login);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both name and password.');
      return;
    }

    const success = login(username, password);
    if (success) {
      router.push('/dashboard');
    } else {
      setError('Invalid name or password.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-md mx-auto w-full px-4">
      <div className="w-full bg-white p-8 rounded-3xl border-2 border-gray-200 shadow-sm text-center">
        <div className="text-6xl mb-4">🦉</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Welcome Back!</h1>
        <p className="text-gray-500 font-medium mb-8">Ready to continue your English journey?</p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl border-2 border-red-200 font-bold mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-4 bg-gray-50 border-2 border-gray-200 rounded-2xl font-bold text-gray-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-gray-50 border-2 border-gray-200 rounded-2xl font-bold text-gray-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>
          <Button type="submit" size="lg" fullWidth className="mt-4">
            Log In
          </Button>
        </form>

        <div className="mt-8 text-gray-500 font-bold">
          Don't have an account?{' '}
          <Link href="/auth/register" className="text-blue-500 hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
