import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAll, getBlogById, update, remove, create } from '../../services/blogService';
import { getUserBlogs } from '../../services/userService';
import { showNotification } from '../notification/notificationSlice';
import { useDispatch } from 'react-redux';


export function useAllBlogs() {
    const { data: blogs = [], isLoading, isError, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: getAll,
    });
    const sortedBlogs = blogs ? blogs.slice().sort((a, b) => b.likes - a.likes) : [];
    return { blogs: sortedBlogs, isLoading, isError, error, queryKey: ['blogs'] };
}

export function useUserBlogs(id) {
    const { data: blogs = [], isLoading, isError, error } = useQuery({
        queryKey: ['userBlogs', id],
        queryFn: () => getUserBlogs(id),
        enabled: !!id,
    });
    const sortedBlogs = blogs ? blogs.slice().sort((a, b) => b.likes - a.likes) : [];
    return { blogs: sortedBlogs, isLoading, isError, error, queryKey: ['userBlogs', id] };
}

export function useSingleBlog(id) {
    const { data: blog, isLoading, isError, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => getBlogById(id),
        enabled: !!id,
    });
    return { blog, isLoading, isError, error, queryKey: ['blog', id] };
}

export function useBlogMutations(invalidationKey) {
    const queryClient = useQueryClient();

    const likeMutation = useMutation({
        mutationFn: (blog) =>
            update(blog.id, { ...blog, likes: blog.likes + 1 }),
        onSuccess: (updatedBlog) => {
            queryClient.setQueryData(['blogs'], (old = []) =>
                old.map((b) => (b.id === updatedBlog.id ? updatedBlog : b))
            );
            queryClient.setQueryData(['userBlogs', updatedBlog.user.id], (old = []) =>
                old.map((b) => (b.id === updatedBlog.id ? updatedBlog : b))
            );
            queryClient.setQueryData(['blog', updatedBlog.id], updatedBlog);
            queryClient.invalidateQueries({ queryKey: invalidationKey });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (blog) => remove(blog.id),
        onSuccess: (_, deletedBlog) => {
            queryClient.setQueryData(['blogs'], (old = []) =>
                old.filter((b) => b.id !== deletedBlog.id)
            );
            queryClient.setQueryData(['userBlogs', deletedBlog.user.id], (old = []) =>
                old.filter((b) => b.id !== deletedBlog.id)
            );
            queryClient.setQueryData(['blog', deletedBlog.id], null);
            queryClient.invalidateQueries({ queryKey: invalidationKey });
        },
    });

    return {
        handleLike: likeMutation.mutate,
        handleDelete: deleteMutation.mutate,
        isLiking: likeMutation.isLoading,
        isDeleting: deleteMutation.isLoading,
    };
}

export function useCreateBlog() {
    const queryClient = useQueryClient();
    const dispatch = useDispatch();

    const createMutation = useMutation({
        mutationFn: (newBlog) => create(newBlog),
        onSuccess: (data, variables) => {
            queryClient.setQueryData(['userBlogs'], (old = []) => [...old, data]);
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            dispatch(showNotification({
                message: `Blog "${data.title}" created successfully!`,
                type: 'success'
            }));
        },
        onError: (error, variables) => {
            const message = error?.response?.data?.error || 'Failed to create blog';
            dispatch(showNotification({
                message: `Error creating "${variables.title}": ${message}`,
                type: 'error'
            }));
        },
    });

    return {
        createBlog: createMutation.mutate,
        isCreating: createMutation.isLoading,
    };
}