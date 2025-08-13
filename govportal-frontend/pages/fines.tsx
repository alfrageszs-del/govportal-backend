import { useEffect, useState } from "react";

export default function Fines() {
  const [fines, setFines] = useState<any[]>([]);
  const [desc, setDesc] = useState("");
  const [link, setLink] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/fines`)
      .then(res => res.json())
      .then(data => setFines(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/fines`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ desc, link }),
    });
    setDesc(""); setLink("");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/fines`);
    const data = await res.json();
    setFines(data);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Штрафные санкции</h1>
      <form onSubmit={handleSubmit} className="mb-6">
        <input type="text" placeholder="Описание" value={desc} onChange={e => setDesc(e.target.value)} className="border p-2 mr-2" />
        <input type="text" placeholder="Ссылка на постановление" value={link} onChange={e => setLink(e.target.value)} className="border p-2 mr-2" />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Добавить</button>
      </form>
      <ul>
        {fines.map((f, idx) => <li key={idx}>{f.desc} — <a href={f.link} target="_blank">{f.link}</a></li>)}
      </ul>
    </div>
  );
}
