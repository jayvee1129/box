import "./App.css";

function Header({ surname }) {
  return <h1 className="header">{surname}</h1>;
}

function Box({ subjectCode }) {
  return <div className="box">{subjectCode}</div>;
}

function Content({ subjectCode }) {
  return <Box subjectCode={subjectCode} />;
}

export default function App() {
  const infos = {
    surname: "John Victor Salac",
    subjectCode: "CPEITEL 3",
  };

return (
    <div className="app">
      <Header surname={infos.surname} />
      <Content subjectCode={infos.subjectCode} />
    </div>
  );
}

App;
