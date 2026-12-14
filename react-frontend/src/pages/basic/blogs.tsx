import { blogs } from "../../data/blogs";

interface BlogProps {
  title: string;
  content: string;
}

const Blog = ({ title, content }: BlogProps) => {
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
