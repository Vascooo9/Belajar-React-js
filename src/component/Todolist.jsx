import { useState } from "react";

function TodoList() {
    const [inputTodos, setInputTodos] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodos = () => {
        if (inputTodos.trim() === "") return;
        setTodos([...todos, inputTodos]);
        setInputTodos("");
    };

    const deleteTodo = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };

    return (
        <>
            <h1>Todo List</h1>
            <input 
                type="text" 
                placeholder="Tambah Aktifitas" onChange={(e) => setInputTodos(e.target.value)}value={inputTodos} 
            />

            <button onClick={addTodos}>Tambah</button>

            <ul>
                {/* 1. Gunakan 'todos' (state), bukan 'TodoList' (fungsi) */}
                {todos.map((item, index) => (
                    // 2. Bungkus dengan 1 elemen (misal <li>) agar tidak error
                    // 3. Gunakan kurung biasa () setelah => supaya otomatis me-return HTML
                    <li key={index}>
                        {item} 
                        <button onClick={() => deleteTodo(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default TodoList;