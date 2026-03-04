import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTransactions, addTransaction, deleteTransaction } from '../services/api';

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0, balance: 0 });
  const [formData, setFormData] = useState({ 
    type: 'expense', 
    amount: '', 
    category: '', 
    description: '' 
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const res = await getTransactions();
      setTransactions(res.data.data.transactions);
      setSummary(res.data.data.summary);
    } catch (error) {
      console.error('Failed to load transactions');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction(formData);
      setFormData({ type: 'expense', amount: '', category: '', description: '' });
      loadTransactions();
    } catch (error) {
      console.error('Failed to add transaction');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      loadTransactions();
    } catch (error) {
      console.error('Failed to delete transaction');
    }
  };

  return (
    <div className="dashboard">
      <h1>📊 Dashboard</h1>
      
      <div className="summary-cards">
        <div className="card income">
          <h3>Total Income</h3>
          <p>${parseFloat(summary.total_income).toFixed(2)}</p>
        </div>
        <div className="card expense">
          <h3>Total Expense</h3>
          <p>${parseFloat(summary.total_expense).toFixed(2)}</p>
        </div>
        <div className="card balance">
          <h3>Balance</h3>
          <p>${parseFloat(summary.balance).toFixed(2)}</p>
        </div>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <h3>Add Transaction</h3>
        <select 
          value={formData.type} 
          onChange={(e) => setFormData({...formData, type: e.target.value})}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input 
          type="number" 
          placeholder="Amount" 
          value={formData.amount} 
          onChange={(e) => setFormData({...formData, amount: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Category (e.g., Food, Salary)" 
          value={formData.category} 
          onChange={(e) => setFormData({...formData, category: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Description" 
          value={formData.description} 
          onChange={(e) => setFormData({...formData, description: e.target.value})} 
        />
        <button type="submit" className="btn-primary">Add Transaction</button>
      </form>

      <div className="transactions-list">
        <h3>Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p>No transactions yet. Add one above!</p>
        ) : (
          transactions.map((t) => (
            <div key={t.id} className={`transaction-item ${t.type}`}>
              <div>
                <strong>{t.category}</strong>
                <p>{t.description}</p>
                <small>{new Date(t.date).toLocaleDateString()}</small>
              </div>
              <div className="transaction-actions">
                <span className={t.type}>
                  {t.type === 'income' ? '+' : '-'}${parseFloat(t.amount).toFixed(2)}
                </span>
                <button onClick={() => handleDelete(t.id)} className="btn-delete">🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;