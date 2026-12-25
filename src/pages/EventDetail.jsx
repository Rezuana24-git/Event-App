import { useParams ,Link } from "react-router";
import { useState, useEffect } from "react";
function EventDetail(){
    const {id} = useParams()
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        async function fetchEvent() {
            try {
                const res = await fetch(`https://6b2e2972e8db50601fe1f141.mockapi.io/events/${id}`)
                if(!res.ok){
                    throw new Error("Could not load this event");
                }
                const result = await res.json();
                setEvent(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchEvent();
    }, [id]);
    if(loading) return <h1>Loading event...</h1>;
    if (error) return <p>{error}</p>;
    if (!event) return <p>Event not found</p>
    return(
        <div className="card">
            <h1>{event.title}</h1>
            <p>Date: {event.date}</p>
            <p>Location: {event.location}</p>
            <p>{event.description}</p>
            <Link to="/">Back to events</Link>
        </div>
    );
}
export default EventDetail;