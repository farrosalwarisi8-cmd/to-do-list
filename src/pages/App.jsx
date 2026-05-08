import '../styles/App.css'
import Input from '../component/input'
import { useEffect, useState } from "react";
import RadioGroup from '../component/radioGroup';
import Button1 from '../component/button';
import Card from '../component/card';

function App() {

  const [form, setForm] = useState({});
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos])
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  const handleSubmit = () => {
    setTodos([...todos, form]);
    setForm({ title: "", desc: "", status: "To Do" })
  }

  return (
    <>
      <div className='flex flex-row justify-center my-10'>
        <div className='flex flex-col items-center justify-center w-80 h-70 bg-blue-50 shadow-2xl rounded-xl p-6 border-2 border-gray-100'>
          <form className=' w-75 mx-auto'>
            <Input
              label="Judul"
              name="title"
              value={form.title}
              onChange={handleChange}
              placholder="Masukkan Judul" />

            <Input
              label="Deskripsi"
              name="desc"
              placholder="Masukkan deskripsi"
              onChange={handleChange}
              value={form.desc} />

            <RadioGroup
              label="Status"
              options={["To do", "In Progress", "Done"]}
              name="status"
              onChange={handleChange}
              value={form.status}
            />

            <Button1 onClick={handleSubmit}>Submit</Button1>
          </form>
        </div>
      </div>

      <div>
        {todos.map((todo, index) => (<Card key={index} title={todo.title} desc={todo.desc} status={todo.status} />))}
      </div>

    </>
  )
}

export default App
