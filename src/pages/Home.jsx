import React from "react";
import { Card } from "../components/Card";
import { usePosts } from "../context/PostContext";
import { ViewToggle } from "../components/ViewToggle";
import { Pagination } from "../components/Pagination";
import { Reader } from "../components/Reader";
import { FeedbackForm } from "../components/FeedbackForm";

export const Home = () => {
  const { visiblePosts, view,loading } = usePosts();
  if(loading){
    return <h2>Loading...</h2>
  }
  return (
    <div className="home">
    <div className="container">
      <div className="card-wrapper">
        <div className="sidebar">
        <Reader/>
        <ViewToggle />
        <FeedbackForm/>
        </div>
        <div className={view === "grid" ? "list" : "grid"}>
          {visiblePosts.map((post) => (
            <Card key={post.id} post={post} />
          ))}
        </div>
      </div>
      <Pagination />
    </div>
    </div>
  );
};
