export default function Team() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-2xl font-bold mb-6">Our Team</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border p-4 rounded">Member 1</div>
          <div className="border p-4 rounded">Member 2</div>
          <div className="border p-4 rounded">Member 3</div>
        </div>
      </div>
    </section>
  );
}