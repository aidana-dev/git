import { useEffect, useState } from "react";

function User() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  const API = "https://0ab96a34098d7852.mokky.dev/user";

  // 📥 GET
  const fetchUsers = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 📤 POST
  const addUser = async () => {
    if (!name || !city || !phone) return;

    try {
      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, city, phone }),
      });

      setName("");
      setCity("");
      setPhone("");

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  // ❌ DELETE
  const deleteUser = async (id) => {
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE",
      });
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📒 Users App</h1>

      <div style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="👤 Аты"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="📍 Жери"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="📞 Телефон"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button style={styles.addBtn} onClick={addUser}>
          ➕ Кошуу
        </button>
      </div>

      <div style={styles.list}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            <p><strong>👤 {user.name}</strong></p>
            <p>📍 {user.city}</p>
            <p>📞 {user.phone}</p>

            <button
              style={styles.deleteBtn}
              onClick={() => deleteUser(user.id)}
            >
              ❌ Өчүрүү
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  addBtn: {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  card: {
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  deleteBtn: {
    marginTop: "10px",
    padding: "8px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#f44336",
    color: "white",
    cursor: "pointer",
  },
};

export default User;