import Layout from '../components/Layout';

export default function Home() {
  return (
    <Layout>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h1 className="text-2xl font-semibold mb-2">Информация о сервисе</h1>
          <p>Официальный IC-портал штата: реестры актов, записи на приём, обращения и приём на службу во ведомства.</p>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-2">Быстрые действия</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li>Зарегистрируйтесь по игровому nickname + static ID + фракция</li>
            <li>Войдите в личный кабинет для подачи заявлений</li>
            <li>Сотрудники ведомств публикуют акты, штрафы и розыск</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}