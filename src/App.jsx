import Button from "./components/Button";

function App() {
  const handleClick = () => console.log("clicked");
  const children="please click";

  return (
    <>
      <Button handleClick={handleClick} color='info'>please click me</Button>
    </>
  );
}

export default App;