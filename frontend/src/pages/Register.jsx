import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', form);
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
        <h1 className="text-3xl font-semibold text-charcoal">Create an account</h1>
        <p className="mt-3 text-sm text-charcoal/70">Sign up to save favorites, track orders, and shop premium fashion.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-sm text-charcoal/80">
            <span className="block uppercase tracking-[0.18em] text-charcoal/50">Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-3 w-full rounded-3xl border border-gray-200 bg-mist px-4 py-4 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20"
              required
            />
          </label>
          <label className="block text-sm text-charcoal/80">
            <span className="block uppercase tracking-[0.18em] text-charcoal/50">Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-3 w-full rounded-3xl border border-gray-200 bg-mist px-4 py-4 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20"
              required
            />
          </label>
          <label className="block text-sm text-charcoal/80">
            <span className="block uppercase tracking-[0.18em] text-charcoal/50">Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-3 w-full rounded-3xl border border-gray-200 bg-mist px-4 py-4 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20"
              required
            />
          </label>
          <button type="submit" className="w-full rounded-full bg-charcoal px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black">
            Create account
          </button>
        </form>
      </div>
    </main>
  );
};

export default Register;
