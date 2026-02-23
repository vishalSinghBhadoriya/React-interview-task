import { usePosts } from "../context/PostContext";

export const Card = ({ post }) => {
    const {removePost}=usePosts();
  return (
    <div className="card">
    <div className="card-content">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      </div>
      <button className="close" onClick={()=>{removePost(post.id)}}>X</button>
    </div>
  );
};