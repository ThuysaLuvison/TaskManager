import "./style.css";
import Lixeira from "../../assets/lixeira.png";

function Home() {
  const tasks = [
    {
      id: 1,
      title: "Estudar React.js",
    },
    {
      id: 2,
      title: "Estudar JavaScript",
    },
    {
      id: 3,
      title: "Estudar Node.js",
    },
  ];
  return (
    <div className="container">
      <form>
        <h1>Cadatro de Tarefas</h1>
        <input placeholder="task title" name="title" type="text" />
        <button type="button">Cadastrar</button>
      </form>

      {tasks.map((task) => (
        <div key={task.id} className="card">
          <div>
            <p>Title: {task.title}</p>
          </div>
          <button type="checkbox"></button>
          <button>
            <img src={Lixeira} alt="Lixeira" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
