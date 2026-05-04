import React, { useEffect, useState } from 'react';

const API_URL = '';

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', status: 'à faire' });
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/api/tasks`);
      setTasks(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editId) {
        await fetch(`${API_URL}/api/tasks/${editId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        setEditId(null);
      } else {
        await fetch(`${API_URL}/api/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      }
      setForm({ title: '', description: '', status: 'à faire' });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const handleEdit = task => { setEditId(task.id); setForm({ title: task.title, description: task.description, status: task.status }); };
  const handleDelete = async id => { await fetch(`${API_URL}/api/tasks/${id}`, { method: 'DELETE' }); fetchTasks(); };

  return (
    <div className="container">
      <h1 className="title">Gestionnaire de Tâches</h1>

      <form className="task-form" onSubmit={handleSubmit}>
        <input className="input" name="title" placeholder="Titre" value={form.title} onChange={handleChange} required />
        <input className="input" name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <select className="select" name="status" value={form.status} onChange={handleChange}>
          <option value="à faire">À faire</option>
          <option value="en cours">En cours</option>
          <option value="terminée">Terminée</option>
        </select>
        <button className="btn" type="submit">{editId ? 'Modifier' : 'Ajouter'}</button>
        {editId && <button type="button" className="btn secondary" onClick={() => { setEditId(null); setForm({ title: '', description: '', status: 'à faire' }); }}>Annuler</button>}
      </form>

      {tasks.length === 0 ? (
        <div className="empty">Aucune tâche trouvée.</div>
      ) : (
        <table className="task-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Description</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id}>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td><span className="status-pill">{task.status}</span></td>
                <td className="actions">
                  <button className="edit" onClick={() => handleEdit(task)}>Modifier</button>
                  <button className="delete" onClick={() => handleDelete(task.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
