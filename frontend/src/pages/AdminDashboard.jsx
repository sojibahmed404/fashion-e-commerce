const AdminDashboard = () => {
  return (
    <main className="px-6 py-10 lg:px-10">
      <section className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-charcoal">Admin Dashboard</h1>
        <p className="text-sm text-charcoal/70">View sales analytics, inventory status, and manage products, orders, and customers.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {['Sales overview', 'Inventory tracking', 'User management', 'Product catalog', 'Order queue', 'Live analytics'].map((card) => (
            <div key={card} className="rounded-3xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-charcoal">{card}</h2>
              <p className="mt-3 text-sm text-charcoal/70">Dedicated controls for a modern enterprise storefront.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
