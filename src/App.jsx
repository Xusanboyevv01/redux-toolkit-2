import './App.css';
import { useState } from 'react';
import { userName, userDelete } from './feature/userSlice';
import { useDispatch, useSelector } from 'react-redux';

function App() {
  let [name, setName] = useState('');
  const dispatch = useDispatch();
  const userNamee = useSelector((state) => state.users);

  function handleSubmit(e) {
    e.preventDefault();

    let newObj = {
      name: name,
    };

    dispatch(userName(newObj));

    setName('');
    e.target.reset();
  }

  return (
    <div className="app-container">
      <div className="redux-section">
        <h1 className="redux-title">Redux-Toolkit</h1>
        <p className="redux-subtitle">
          Redux-Toolkit orqali foydalanuvchilar ro'yxatini boshqarish oynasi.
        </p>

        <form onSubmit={handleSubmit} className="redux-form">
          <input
            className="redux-input"
            type="text"
            placeholder="Foydalanuvchi ismi..."
            onChange={(e) => setName(e.target.value)}
            required
          />

          <button className="redux-button">Qo'shish</button>
        </form>

        <h3 className="redux-list-wrapper">
          {userNamee && userNamee.length > 0 ? (
            <div className="redux-list">
              {userNamee.map((item, index) => {
                return (
                  <div key={index} className="redux-item">
                    <li className="redux-item-text">{item.name}</li>
                    <button
                      className="redux-item-delete"
                      onClick={() => dispatch(userDelete(item.name))}
                    >
                      O'chirish
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="redux-empty-text">Hozircha foydalanuvchilar yo'q.</p>
          )}
        </h3>
      </div>

      <div className="app-divider"></div>
    </div>
  );
}

export default App;