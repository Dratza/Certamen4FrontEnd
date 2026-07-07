import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // Estado para el buscador

  useEffect(() => {
    const storedItems =
      JSON.parse(localStorage.getItem('items')) || [];
    setItems(storedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems(items.map(item => item.id ===
      itemToEdit.id ? { ...item, value } : item));
      setItemToEdit(null);
    } else {
      // Agregamos completeado
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
  };

//confirmacion de eliminacion
  const deleteItem = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este elemento?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  // Marcar como completado
  const toggleComplete = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Borrar todos los elementos
  const deleteAll = () => {
    if (items.length > 0 && window.confirm('¿Estás seguro de borrar TODOS los elementos?')) {
      setItems([]);
    }
  };

  // Filtrar según el buscador
  const filteredItems = items.filter(item => 
    item.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>CRUD con LocalStorage</h1>
      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit}
      />
      
      {/* contador de los elementos */}
      <p className="counter">Total: {items.length}</p>

      {/* Buscador */}
      <input 
        type="text" 
        placeholder="Buscar elemento..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Botón Borrar Todo */}
      {items.length > 0 && (
        <button onClick={deleteAll} className="delete-all-btn" style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>
          Borrar Todo
        </button>
      )}
      
      {/*items filtrados*/}
      <List 
        items={filteredItems} 
        deleteItem={deleteItem} 
        editItem={editItem}
        toggleComplete={toggleComplete} 
      />
    </div>
  );
}

export default App;