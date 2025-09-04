import { useState } from "react";

function CreatePost({post,onAddComment}) {
    const [comment, setComment] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        onAddComment(post.id, {user: "demo_user", text: comment});
        setComment("");
    }

    return (
        <div>
            <b>Comments:</b>
            <ul>
                {post.comments && post.comments.map((cmt, index) => (
                    <li key={index}><b>{cmt.user}:</b> hi {cmt.text}</li>
                ))}
            </ul>
        <form onSubmit={handleSubmit}>
            <textarea
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                required
                style={{width: "100%", height: "60px"}}
            /><br />
            <button type="submit">Comment</button>
        </form>
        </div>
    );
}
export default CreatePost;