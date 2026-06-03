import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { register as registerApi } from '../api/auth.api';
import useAuthStore from '../store/authStore';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [role, setRole] = useState('student');
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.login);

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');
    try {
      const res = await registerApi({
        ...data,
        batch: Number(data.batch),
        role: role
      });
      setAuth(res.user, res.token);
      navigate('/feed');
    } catch (error) {
      setServerError(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface p-8 rounded-2xl shadow-sm border border-border">
        {/* ... Header content ... */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-4">
            B
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Create an account</h1>
          <p className="text-text-secondary mt-2">Join your campus community</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
          <button 
            type="button"
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'student' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary'}`}
            onClick={() => setRole('student')}
          >
            Student
          </button>
          <button 
            type="button"
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'tpo' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary'}`}
            onClick={() => setRole('tpo')}
          >
            TPO
          </button>
        </div>

        {serverError && (
          <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm mb-6 text-center">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Full Name</label>
            <input
              className="input-field"
              placeholder="John Doe"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <p className="text-rose-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="student@college.edu"
              {...register('email', { required: 'Email is required' })}
            />
             {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">College</label>
              <input
                className="input-field"
                placeholder="NIT Trichy"
                {...register('college', { required: 'College is required' })}
              />
               {errors.college && <p className="text-rose-500 text-xs mt-1">{errors.college.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Batch (Year)</label>
              <input
                type="number"
                className="input-field"
                placeholder="2025"
                {...register('batch', { 
                  required: 'Batch is required',
                  min: { value: 2000, message: 'Invalid year' },
                  max: { value: 2100, message: 'Invalid year' }
                })}
              />
               {errors.batch && <p className="text-rose-500 text-xs mt-1">{errors.batch.message}</p>}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Branch</label>
            <input
              className="input-field"
              placeholder="Computer Science"
              {...register('branch')}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' }
              })}
            />
             {errors.password && <p className="text-rose-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-3 flex justify-center">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-text-secondary mt-8">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
