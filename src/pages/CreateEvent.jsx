import { useState } from "react";
import { useNavigate } from "react-router";
function CreateEvent(){
    const [form, setForm] = useState({ title: "", date: "", location: "", description: "" });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const navigate = useNavigate();
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
     function validate() {
        const found = {};
        const today = new Date().toLocaleDateString("en-CA"); 
        if (!form.title.trim()) found.title = "Title is required";
        if (!form.date) found.date = "Date is required";
        else if (form.date < today) found.date = "Date cannot be in the past";
        if (!form.location.trim()) found.location = "Location is required";
        if (!form.description.trim()) found.description = "Description is required";
        return found;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        setSubmitting(true);
        setSubmitError("");
        try {
            const res = await fetch("https://6b2e2972e8db50601fe1f141.mockapi.io/events", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error();
            navigate("/");
        } catch {
            setSubmitError("Could not save the event. Try again.");
            setSubmitting(false);
        }
    }
    return(
        <form onSubmit={handleSubmit} noValidate>
            <h1>Create Event</h1>

            <label htmlFor="title">Title</label>
            <input id="title" name="title" value={form.title} onChange={handleChange} />
            {errors.title && <p>{errors.title}</p>}

            <label htmlFor="date">Date</label>
            <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
            {errors.date && <p>{errors.date}</p>}

            <label htmlFor="location">Location</label>
            <input id="location" name="location" value={form.location} onChange={handleChange} />
            {errors.location && <p>{errors.location}</p>}

            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange} />
            {errors.description && <p>{errors.description}</p>}

            {submitError && <p>{submitError}</p>}
            <button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Create event"}
            </button>
        </form>
    );
}
export default CreateEvent;