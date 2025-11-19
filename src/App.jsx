import './App.css';

const img = 'https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg';

const site = {
  name: 'olx',
  link: 'https://www.olx.ua/uk/'
};

const num1 = 10;
const num2 = 2;

function calc() {
  const result = num1 + num2;
  return <p>{result}</p>;
}

function Colors() {
  const colors = ['blue', 'green', 'red'];
  return (
    <ul>
      {colors.map((color, index) => (
        <li key={index}>{color}</li>
      ))}
    </ul>
  );
}

function App() {
    const name = <h1>Nazar</h1>
  return (
    <div>
      <h1>{site.name}</h1>
      <a href={site.link}>сайт</a>

      <div>
        <p>Ласкаво просимо до нашого сайту!</p>
        <img src={img} alt="picture" />
      </div>

      <div>
        <h2>Результат обчислень:</h2>
        {calc()}
      </div>

      <div>
        <h2>кольори:</h2>
        <Colors />
        {name}
      </div>
    </div>
    
  );
}

export default App;