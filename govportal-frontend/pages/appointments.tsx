import { useEffect, useState } from "react";

export default function Appointments() {
  const [target, setTarget] = useState("Министерство финансов");
  const [date, setDate] = useState("");
  const [list, setList] = useState<any[]>([]);

  const targets = [
    "Министерство финансов",
    "Губернатор",
    "Вице-губернатор",
    "Министерство юстиции",
    "Коллегия адвокатов",
    "Аппарат правительства",
    "Министерство обороны",
    "Министерство безопасности",
    "Министерство здравоохранения"
  ];

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/appointments`)
      .then(res => res.json())
      .then(data => setList(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/appointments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target, date }),
    });
    setDate("");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/appointments`);
    const data = await res.json();
    setList(data);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Запись на прием</h1>
      <form onSubmit={handleSubmit} className="mb-6">
        <select value={target} onChange={e => setTarget(e.target.value)} className="border p-2 mr-2">
          {targets.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} className="border p-2 mr-2" />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Записаться</button>
      </form>
      <ul>
        {list.map((a, idx) => <li key={idx}>{a.target} — {a.date}</li>)}
      </ul>
    </div>
  );
}
