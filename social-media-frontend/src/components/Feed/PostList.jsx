
import { useState }  from "react";
import PostItem from "./PostItem";
import { Link } from "react-router-dom";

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

function PostList() {
    const [posts, setPosts] = useState(mockPosts);

    const addPost = (post) => {
        setPosts([post, ...posts]);
    }

    const addComment = (postId, comment) => {
        setPosts(posts.map(post => {
            if (post.id === postId) {
                return {...post, comments: [...post.comments, comment]};
            }
            return post;
        }));
    }
        return(
            <div>
                <Link to="/create-post">Create New Post</Link>
                <h2>Posts</h2>
                <hr/>
                <PostItem               
                posts={posts}
                onAddPost={addPost}
                onAddComment={addComment}
                />
             </div>
        )
    }
export default PostList;