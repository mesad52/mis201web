import { useState } from "react";

function App() {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setmail] = useState("");
    const [result, setResult] = useState("");

    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleSurnameChange(event) {
        setSurname(event.target.value);
    }

    function handlemailChange(event) {
        setmail(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        setResult(name + " " + surname + " " + email);
        setSurname("");
        setName("");
        setmail("");
    }

    return (
        <div>
            <h1>User Registration</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Full Name: </label>
                <input type="text"
                       id="name"
                       value={name}
                       onChange={handleNameChange}
                       required />
                <label htmlFor="surname">Surname: </label>
                <input type="text"
                       id="surname"
                       value={surname}
                       onChange={handleSurnameChange}
                       required />
                <label htmlFor="email">Email: </label>
                <input type="text"
                       id="email"
                       value={email}
                       onChange={handlemailChange}
                       required />
                <button type="submit">Register</button>
            </form>
            <p>Registered name: {result}</p>
        </div>
    );
}
export default App;