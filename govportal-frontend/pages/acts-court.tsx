import { useEffect, useState } from "react";

export default function ActsCourt() {
  const [acts, setActs] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/acts-court`)
      .then(res => res.json())
      .then(data => setActs(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/acts-court`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, link }),
    });
    setTitle(""); setLink("");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/acts-court`);
    const data = await res.json();
    setActs(data);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Акты суда</h1>
      <form onSubmit={handleSubmit} className="mb-6">
        <input type="text" placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} className="border p-2 mr-2" />
        <input type="text" placeholder="Ссылка" value={link} onChange={e => setLink(e.target.value)} className="border p-2 mr-2" />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Добавить</button>
      </form>
      <ul>
        {acts.map((a, idx) => <li key={idx}>{a.title} — <a href={a.link} target="_blank">{a.link}</a></li>)}
      </ul>
    </div>
  );
}
