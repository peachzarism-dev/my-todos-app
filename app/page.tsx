'use client';
import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Home() {
  const [task, setTask] = useState('');

  const addTask = async () => {
    await supabase.from('todos').insert([{ task: task }]);
    setTask('');
    alert('บันทึกสำเร็จ!');
  };

  return (
    <main style={{ padding: '50px' }}>
      <h1>To-Do List</h1>
      <input 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
        placeholder="พิมพ์สิ่งที่ต้องทำ" 
      />
      <button onClick={addTask}>เพิ่มข้อมูล</button>
    </main>
  );
}