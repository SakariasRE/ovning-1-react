import './App.css'
import UserCard from './components/UserCard'
import Counter from './components/Counter'

function App() {
    return (
        <div>
            <h1>min app</h1>

            <Counter />

            <UserCard
            name="sakarias"
            age={21}
            email="sakarias12@gmail.com"
            />
        </div>
    )
}


export default App
