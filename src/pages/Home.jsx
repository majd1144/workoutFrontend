 import { useEffect, useState } from "react"
import ax from 'axios'
import WorkoutDetails from "../components/WorkoutDetails"
import WorkoutForm from "../components/WorkoutForm"

const Home = () => {
    const [workouts, setWorkouts] = useState(null)
    const [show, setShow] = useState(false)
    const users=JSON.parse(localStorage.getItem('user'))
    useEffect(() => {
        const fetchWorkouts = async () => {
            try {
                let response = await ax.get(import.meta.env.VITE_URI + "/api/workouts",{
                                    headers:{'Authorization':`Bearer ${users.token}`}
                });

                console.log(response.data)
                setWorkouts(response.data)
            } catch (err) {
                console.log(`ERROR! ${err.response.data.error}`);
            }
           
        };  if(users){
                fetchWorkouts()
            }
    }, [show])
    return (
        <div className="home">
            <div className="workouts">
                {workouts && workouts.map(workout => (
                    <WorkoutDetails workout={workout} setShow={setShow} show={show} key={workout._id} />
                ))}
            </div>
            <WorkoutForm setShow={setShow} show={show} />
        </div>
    )
}
export default Home