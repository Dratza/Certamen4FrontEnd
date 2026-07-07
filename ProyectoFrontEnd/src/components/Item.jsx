import React from 'react';

function Item({ item, deleteItem, editItem, toggleComplete }) {
  return (
    <li>
      {/* Checkbox para el estado de completado */}
      <input 
        type="checkbox" 
        checked={item.completed || false} 
        onChange={() => toggleComplete(item.id)} 
      />
      
      <span style={{ textDecoration: item.completed ? 'line-through' : 'none', marginLeft: '8px' }}>
        {item.value}
      </span>
      
      <button onClick={() => editItem(item)}>
        Editar
      </button>
      <button onClick={() => deleteItem(item.id)}>
        Eliminar
      </button>
    </li>
  );
}

export default Item;