import { useParams,Link,useNavigate} from "react-router-dom";
import { useState } from "react";

const mockPosts = [
    {id:1,
     user: "alice",
     text:"Hello World!",
     created_at: "2023-10-01 10:00",
     comments: [
        {user: "bob",text: "Nice post!"},
    ],
},
{id:2,
        user: "bob",
        text:"React is awesome!",
        created_at: "2023-10-02 12:30",
        comments: [
            {user: "alice", text: "I agree!"}
        ]
}
]

function PostDetail() {
    
    const { id } = useParams();
    const navigate = useNavigate();
    const post = mockPosts.find(p => p.id === parseInt(id));

    const [comment, setComment] = useState(post ? post.comments : []);
    const [newComment, setNewComment] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!newComment.trim()) return;
        setComment([...comment, {user: "demo_user", text: newComment}]);
        setNewComment("");
    }


    if (!post) {
        return (
            <div>
                <h2>Post Not Found</h2>
                <p>The post you are looking for does not exist.</p>
                <Link to="/">Go back to Posts</Link>
            </div>
        );
    }

    return (
        <div>
            <button onClick={() => navigate(-1)}>Back</button>
            <h2>Post by {post.user}</h2>
            <p>{post.text}</p>
            <p>Created at: {post.created_at}</p>
            <h3>Comments:</h3>
            <ul>
                {comment.map((cmt, index) => (
                    <li key={index}><b>{cmt.user}:</b> {cmt.text}</li>
                ))}
            </ul>
            <form onSubmit={handleSubmit}>
            <textarea
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                required
                style={{width: "100%", height: "60px"}}
            /><br />
            <button type="submit">Comment</button>
        </form>
        </div>
    );
}

export default PostDetail;
