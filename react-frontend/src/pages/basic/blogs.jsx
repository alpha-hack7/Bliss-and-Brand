import { blogs } from "../../data/blogs";

const Blog = ({ title, content }) => {
  return (
    <div>
      <h2>{title}</h2>
      <p>{content}</p>
    </div>
  );
};
const Blogs = () => {
  return (
    <div>
      {blogs.map((blog) => (
        <Blog key={blog.id} title="Something" content="Something" />
      ))}
    </div>
  );
};

export default Blogs;
