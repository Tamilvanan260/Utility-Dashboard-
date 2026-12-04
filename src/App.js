import Counter from "./components/Counter";
import RandomNumber from "./components/Randomnumber";


function App() {
    return (
        <div>
            <h1 className="heading">React Utility Dashboard</h1>
            <div className="dashboard">
                <Counter />
                <RandomNumber />
            </div>
        </div>

    )
}

export default App;