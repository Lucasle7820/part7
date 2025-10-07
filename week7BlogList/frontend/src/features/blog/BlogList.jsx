import Blog from './Blog';
import Togglable from '../../components/Togglable';

export default function BlogList({ blogs = [], handleLike, handleDelete }) {

    const blogArray = Array.isArray(blogs) ? blogs : [blogs];

    return (
        <div>
            {blogArray.map(blog => (
                <Togglable key={blog.id} buttonLabel={blog.title}>
                    <Blog
                        blog={blog}
                        handleLike={() => handleLike(blog)}
                        handleDelete={() => handleDelete(blog)}
                    />
                </Togglable>
            ))}
        </div>
    );
}