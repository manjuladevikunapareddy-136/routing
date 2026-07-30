import "./Posts.css";
import { useState, useEffect } from "react";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [filterPosts, setFilterPosts] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);

        const res = await fetch("https://dummyjson.com/posts");
        const result = await res.json();

        const dataWithImages = result.posts.map((post) => ({
          ...post,
          image: `https://dummyjson.com/image/400x250?text=Post+${post.id}`,
        }));

        setPosts(dataWithImages);
        setFilterPosts(dataWithImages);

        const allTags = dataWithImages.flatMap((p) => p.tags);
        setTags([...new Set(allTags)]);

        setLoading(false);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  function filterByTag(tag) {
    if (tag === "All") {
      setFilterPosts(posts);
    } else {
      const filtered = posts.filter((p) => p.tags.includes(tag));
      setFilterPosts(filtered);
    }
  }

  return (
    <div className="posts-container">
      <div className="categories">
        <button onClick={() => filterByTag("All")} className="cat-btn">
          All
        </button>

        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => filterByTag(tag)}
            className="cat-btn"
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="cards">
        {loading ? (
          <h2>Loading...</h2>
        ) : filterPosts.length === 0 ? (
          <h2>No Posts Found</h2>
        ) : (
          filterPosts.map((post) => (
            <div className="card" key={post.id}>
              <img src={post.image} alt={post.title} />
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <small>Tags: {post.tags.join(", ")}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Posts;