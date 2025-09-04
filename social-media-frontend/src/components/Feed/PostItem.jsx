import { render } from "@testing-library/react";
import CreatePost from "../Post/CreatePost";
import CommentList from "../Comments/CommentList";
import { Link } from "react-router-dom";


function PostItem({posts, onAddPost, onAddComment}) {

    return(
        <div>
            <CreatePost onAddPost={onAddPost} />
            {
                posts.map(post => (
                    <div key={post.id} style={{border: "1px solid #ccc", padding: "10px", marginBottom: "10px"}}>
                        <Link to={`/post/${post.id}`}>
                        <b>{post.user}</b><small>{post.created_at}</small>
                        <div>{post.text}</div>
                        </Link>
                        <CommentList post = {post} onAddComment={onAddComment} />
                    </div>
                ))
            }
        </div>
    )
}

export default PostItem;