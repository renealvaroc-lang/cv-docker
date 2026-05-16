import { useEffect, useState } from "react";

function App() {
  const [cv, setCv] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("http://localhost:4000/cv")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error backend");
        }
        return res.json();
      })
      .then((data) => setCv(data))
      .catch((error) => {
        console.error(error);
        setError(true);
      });
  }, []);

  if (error) {
    return <h2 style={{ textAlign: "center" }}>Esperando conexión con backend...</h2>;
  }

  if (!cv || !cv.persona) {
    return <h2 style={{ textAlign: "center" }}>Cargando CV...</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src={cv.persona.foto}
          alt="Foto"
          style={styles.image}
        />

        <h1>
          {cv.persona.nombre} {cv.persona.apellido}
        </h1>

        <h3>{cv.persona.profesion}</h3>

        <p><strong>Ciudad:</strong> {cv.persona.ciudad}</p>
        <p><strong>Teléfono:</strong> {cv.persona.telefono}</p>
        <p><strong>Email:</strong> {cv.persona.email}</p>
        <p><strong>Fecha de nacimiento:</strong> {cv.persona.fecha_nacimiento}</p>

        <hr />

        <p>{cv.persona.descripcion}</p>

        <hr />

        <h2>Formación Académica</h2>

        <ul style={styles.list}>
          {cv.formacion.map((item) => (
            <li key={item.id} style={styles.listItem}>
              <strong>{item.titulo}</strong><br />
              {item.institucion} ({item.anio})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f0f2f5",
    padding: "20px",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 0 15px rgba(0,0,0,0.15)",
    width: "500px",
    textAlign: "center",
  },
  image: {
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    marginBottom: "15px",
    padding: "10px",
    background: "#f8f8f8",
    borderRadius: "8px",
  },
};

export default App;
