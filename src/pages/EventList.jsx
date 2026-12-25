import { useState , useEffect } from "react";
import { Link } from "react-router";
function EventList(){
    const [events, setEvents] = useState([]);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState("");
    useEffect(()=>{
        async function fetchEvents() {
            try{
                const res = await fetch("https://6b2e2972e8db50601fe1f141.mockapi.io/events")
                if(!res.ok){
                    throw new Error("Something went wrong")
                }
                const result = await res.json()
                setEvents(result)
            }
            catch(err){
                setError(err.message);
            }
            finally{
                setLoading(false)
            }
        }
        fetchEvents();
    }, [])
    if (loading){
        return(
            <h1>Loading events...</h1>
        )
    }
    if(error){
        return (
            <p>{error}</p>
        )
    }
    if(events.length === 0){
        return(
            <p>No events yet</p>
        )
    }

    return(
        <>
           {events.map((ev)=>(
            <div key={ev.id} className="card" >
                <Link to={`/events/${ev.id}`}>
                    <h3>{ev.title}</h3>
                    <p>📅 {ev.date} · 📍 {ev.location}</p>
                </Link>
            </div>
                ))}
        </>
    );
}


export default EventList;