import { useEffect, useState } from "react";

export default function Wanted() {
  const [list, setList] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/wanted`)
      .then(res => res.json())
      .then(data => setList(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/wanted`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, reason }),
    });
    setName(""); setReason("");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/wanted`);
    const data = await res.json();
    setList(data);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Федеральный розыск</h1>
      <form onSubmit={handleSubmit} className="mb-6">
        <input type="text" placeholder="Имя" value={name} onChange={e => setName(e.target.value)} className="border p-2 mr-2" />
        <input type="text" placeholder="Причина" value={reason} onChange={e => setReason(e.target.value)} className="border p-2 mr-2" />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Добавить</button>
      </form>
      <ul>
        {list.map((w, idx) => <li key={idx}>{w.name} — {w.reason}</li>)}
      </ul>
    </div>
  );
}
