const blogs = [
  {
    id: 1,
    title: "Something",
    content: "Something",
  },
  {
    id: 2,
    title: "Something2",
    content: "Something2",
  },
];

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
