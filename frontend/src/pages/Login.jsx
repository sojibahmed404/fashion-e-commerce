import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-10 shadow-soft">
        <h1 className="text-3xl font-semibold text-charcoal">Welcome back</h1>
        <p className="mt-3 text-sm text-charcoal/70">Log in to manage your account and shop the latest collection.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {['email', 'password'].map((field) => (
            <label key={field} className="block text-sm text-charcoal/80">
              <span className="block uppercase tracking-[0.18em] text-charcoal/50">{field}</span>
              <input
                type={field}
                name={field}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="mt-3 w-full rounded-3xl border border-gray-200 bg-mist px-4 py-4 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20"
                required
              />
            </label>
          ))}
          <button type="submit" className="w-full rounded-full bg-charcoal px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black">
            Log in
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-charcoal/70">
          New to AURELIA? <Link to="/register" className="font-semibold text-charcoal underline">Create account</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
