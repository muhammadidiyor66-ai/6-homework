import { useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ali",
      lastName: "Valiyev",
      email: "ali@gmail.com",
    },
    {
      id: 2,
      name: "Vali",
      lastName: "Karimov",
      email: "vali@gmail.com",
    },
  ]);

  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function addUser(e) {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      ...formData,
    };

    setUsers([...users, newUser]);

    setFormData({
      name: "",
      lastName: "",
      email: "",
    });

    setIsOpen(false);
  }

  function deleteUser(id) {
    setUsers(users.filter((user) => user.id !== id));
  }

  return (
    <div className="container">
      <h1>User Management</h1>

      <button
        className="open-btn"
        onClick={() => setIsOpen(true)}
      >
        Add User
      </button>

      <table>
        <thead>
          <tr>
            <th>T/R</th>
            <th>Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index}</td>
              <td>{user.name}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isOpen && (
        <div
          className="overlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>User Management</h2>

            <form onSubmit={addUser}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="submit-btn"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;