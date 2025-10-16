import { useState } from 'react'
import ax from 'axios'


const WorkoutForm = ({ show, setShow }) => {
    const [title, setTitle] = useState('')
    const [load, setLoad] = useState('')
    const [reps, setReps] = useState('')
    const [error, setError] = useState(null)
   const handleSubmit = async (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('user'));
    if (!users || !users.token) {
        setError("User not logged in");
        return;
    }

    if (!title || !load || !reps) {
        setError('please make sure you add all fields');
        return;
    }

    const workout = { title, load: Number(load), reps: Number(reps) };

    try {
        const response = await ax.post(
            import.meta.env.VITE_URI + "/api/workouts",
            workout,
            { headers: { 'Authorization': `Bearer ${users.token}` } }
        );
        setError(null);
        setTitle('');
        setLoad('');
        setReps('');
        setShow(!show);
        console.log('new workout added:', response.data);
    } catch (err) {
        console.log(err);
        if (err.response && err.response.data && err.response.data.error) {
            setError(err.response.data.error);
        } else if (err.request) {
            setError("No response from server");
        } else {
            setError(err.message);
        }
    }
};
    return (
        <form className="create" onSubmit={handleSubmit}>
            <h3>Add a New Workout</h3>
            <label>Excersize Title:</label>
            <input
                type="text"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
            />
            <label>Load (in kg):</label>
            <input
                type="number"
                onChange={(e) => setLoad(e.target.value)}
                value={load}
            />
            <label>Number of Reps:</label>
            <input
                type="number"
                onChange={(e) => setReps(e.target.value)}
                value={reps}
            />
            <button>Add Workout</button>
            {error && <div className="error">{error}</div>}
        </form>
    )
}

export default WorkoutForm
// https://github.com/majd1144/workoutBackend.git