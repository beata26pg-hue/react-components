import './Users.css'
import { useState } from "react";
import {
    UserRound,
    Mail,
    PlusCircle
} from "lucide-react";


export default function Users() {
    const mockData = [
        { username: 'Ola Normann', email: 'ola.normann@norge.no' },
        { username: 'Torleif', email: 'torleif@kodehode.no' },
        { username: 'Jan Egil', email: 'jan.egil@kodehode.no' },
        { username: 'Sander', email: 'sander@kodehode.no' },
    ]
    // States for adding new users to the array
    const [users, setUsers] = useState(mockData);
    const [newUser, setNewUser] = useState({});

    function addUser(e) {
        e.preventDefault(); // Prevents page refresh
        setUsers(prev => [newUser, ...prev]);
        setNewUser({});//clear form

    }
    function handleUpdate(e) {
        const { name, value } = e.target;
        setNewUser(prev => ({ ...prev, [name]: value }))
    }

    return <>
        <div className="user-list">
            <h3>Nyeste medlemmer</h3>
            <div>
                {
                    users.map((user, i) => {
                        return (
                            <div className="user flex" key={i}>
                                <UserRound />
                                <div>
                                    <h4>{user.username}</h4>
                                    <p>{user.email}</p>
                                </div>
                            </div>
                        );
                    })}
            </div>
        </div>
        <div className="user-form-container">
            <h3>Legg til ny</h3>
            <form className="user-form" onSubmit={addUser}>
                <div className='form-group'>
                    <label htmlFor="username">Brkernavn</label>
                    <input
                        type="text"
                        placeholder="Brukernavn"
                        name="username"
                        required
                        onChange={handleUpdate}
                        value={newUser.username || ""}
                    />
                </div>
                <div className='form-group'>
                    <label htmlFor="email">E-post</label>
                    <input
                        type="text"
                        placeholder="E-post"
                        name="email"
                        required
                        onChange={handleUpdate}
                        value={newUser.email || ""}
                    />
                </div>
                <button type="submit" className="btn-new-user"><PlusCircle />Legg til ny bruker</button>
            </form>
        </div>

    </>
}