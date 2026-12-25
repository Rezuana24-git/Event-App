import { Link } from "react-router";
function NotFound(){
    return(
        <div className="card">
            <h1>404</h1>
            <p>Sorry, this page doesn't exist.</p>
            <Link to="/">Back to events</Link>
        </div>
    );
}
export default NotFound;