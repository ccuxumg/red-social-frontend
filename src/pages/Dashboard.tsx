import '../styles/dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-background">
      <div className="dashboard-container">
        <h1>
          Bienvenido a <span>Red Social</span>
        </h1>
        <p>Tu espacio para conectar y compartir momentos</p>

        <div className="dashboard-card">
          <h2>Comienza tu experiencia</h2>
          <p>Aquí podrás ver publicaciones, amigos y mucho más.</p>
          <button>Explorar</button>
        </div>
      </div>
    </div>
  );
}



