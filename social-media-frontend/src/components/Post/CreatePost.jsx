import { useState } from "react";

function CreatePost({onAddPost}) {
    const [text, setText] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        const newPost = {
            id: Date.now(),
            user: "demo_user",
            text,
            created_at: new Date().toISOString(),
            comments: [],
        };
        console.log("onAddPost:", typeof(onAddPost));
        if (onAddPost ) {
            onAddPost(newPost);
            setText("");
        } else {
            alert("onAddPost is not a function");
            setText("");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{marginBottom: "20px"}}>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What's on your mind?"
                required
                style={{width: "100%", height: "60px"}}
            /><br />
            <button type="submit">Post</button>
        </form>
    );
}

export default CreatePost;