const Dashboard = () => {
  return (
    <main className="px-6 py-10 lg:px-10">
      <section className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-charcoal">Customer Dashboard</h1>
        <p className="text-sm text-charcoal/70">Manage your profile, orders, addresses, and wishlist in one premium workspace.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {['Order history', 'Saved addresses', 'Wishlist'].map((label) => (
            <div key={label} className="rounded-3xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-charcoal">{label}</h2>
              <p className="mt-3 text-sm text-charcoal/70">Quick access to your account essentials and recent activity.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
