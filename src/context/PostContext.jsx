import axios from "axios"
import { createContext, useContext, useEffect, useState } from "react"
const PostContext=createContext();
export const usePosts=()=>useContext(PostContext);
export const PostProvider = ({children}) => {
    const[allPost,setAllPost]=useState([]);
    const[loading,setLoading]=useState(true);
    const[currentPage,setCurrentPage]=useState(1);
    const[view,setView]=useState("grid");
    const postPerPage=6;
    const totalPage=Math.ceil(allPost.length/postPerPage);
    const visiblePosts=allPost.slice(
        (currentPage-1)* postPerPage,
        currentPage* postPerPage
    )

useEffect(()=>{
const timer=setTimeout(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts")
.then(res=>{
    setAllPost(res.data);
    setLoading(false);
});
}, 5000);
return ()=>clearTimeout(timer)
},[])

    const toggleView=()=>{
        setView(prev=>(prev=="grid"?"list":"grid"));
    }
  const removePost=(id)=>{
    setAllPost(allPost.filter((prev)=>prev.id!=id))
  }
  return (
    <PostContext.Provider
    value={{allPost,currentPage,setCurrentPage, postPerPage,totalPage,visiblePosts,removePost,toggleView,view,loading}}>
{children}
    </PostContext.Provider>
  )
}
