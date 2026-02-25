import { supabase } from "@/lib/supabase";

export default async function BlogPage() {
  const { data } = await supabase.from("blogs").select("*");

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      {data?.map((b) => (
        <div key={b.id} className="border p-4 mb-4 rounded">
          {b.title}
        </div>
      ))}
    </div>
  );
}