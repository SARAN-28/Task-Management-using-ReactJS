import "./style.css"
import { useReducer, useState } from "react";

const taskReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, action.payload];

    case "UPDATE_TASK":
      return state.map((task, index) =>
        index === action.index ? action.payload : task
      );

    case "DELETE_TASK":
      return state.filter((_, index) => index !== action.index);

    default:
      return state;
  }
};

const App = () => {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  const [form, setForm] = useState({
    title: "",
    startDate: "",
    endDate: "",
    members: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.startDate || !form.endDate || !form.members) {
      alert("Fill all fields");
      return;
    }

    if (editIndex !== null) {
      dispatch({
        type: "UPDATE_TASK",
        index: editIndex,
        payload: form,
      });
      setEditIndex(null);
    } else {
      dispatch({
        type: "ADD_TASK",
        payload: form,
      });
    }

    setForm({
      title: "",
      startDate: "",
      endDate: "",
      members: "",
    });
  };

  const editTask = (task, index) => {
    setForm(task);
    setEditIndex(index);
  };

  const deleteTask = (index) => {
    dispatch({ type: "DELETE_TASK", index });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>TASK MANAGEMENT</h2>

      <form onSubmit={handleSubmit}>

        <input type="text" name="title" placeholder="Task Title" value={form.title} onChange={handleChange}/>

        <input type="date" name="startDate" value={form.startDate} onChange={handleChange}/>

        <input type="date" name="endDate" value={form.endDate} onChange={handleChange}/>

        <input type="text" name="members" placeholder="Task Members" value={form.members} onChange={handleChange}/>

        <button type="submit">{editIndex !== null ? "Update Task" : "Add Task"}</button>

      </form>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Members</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, index) => (
            <tr key={index}>
              <td>{task.title}</td>
              <td>{task.startDate}</td>
              <td>{task.endDate}</td>
              <td>{task.members}</td>
              <td>
                <button onClick={() => editTask(task, index)}>Edit</button>
                <button onClick={() => deleteTask(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
