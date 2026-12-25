import { useParams } from "react-router";
function EventDetail(){
    const {id} = useParams()
    return(
        <>
        <h1>Event detail page</h1>
        <p>Event ID: {id}</p>
        </>
    );
}
export default EventDetail;