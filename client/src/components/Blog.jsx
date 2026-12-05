import useData from "../hooks/useData";
import blogData from "../mockData/blogData";
import Preloader from "./Preloader";
import ErrorMessage from "./ErrorMessage";

export const BlogArticle = ({ post, textClassName }) => {
  const { img, date, title, link } = post;

  return (
    <div className="block_content">
      <img className="blog_section__img" src={img.src} alt={img.alt} />
      <div className={textClassName}>
        <p className="date">{date}</p>
        <h2 className="text_article">{title}</h2>
        <a href={link.href} className="link_arcticle">
          {link.title}
        </a>
      </div>
    </div>
  );
};

const Blog = () => {
  const { isLoading, isError, error, data } = useData({
    endpoint: "blog",
    options: {
      method: "GET",
    },
  });

  if (isLoading) return <Preloader />;
  if (isError) return <ErrorMessage error={error} />;

  const renderedData = data || blogData;
  const { header, posts } = renderedData;
  const [mainPost, ...secondaryPosts] = posts;

  return (
    <>
      <h1 className="title_content_blog">{header}</h1>
      <div className="container_content_blog">
        {mainPost && (
          <div className="left_block_content">
            <BlogArticle post={mainPost} textClassName="block_text_left" />
          </div>
        )}
        <div className="right_block_content">
          {secondaryPosts.map((post, index) => (
            <BlogArticle
              key={index}
              post={post}
              textClassName="block_text_right"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;