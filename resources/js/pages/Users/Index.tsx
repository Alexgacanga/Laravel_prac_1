import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';

export default function UsersIndex({ users, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [editingUser, setEditingUser] = useState(null);

    const { data, setData, post, put, reset, errors } = useForm({
        name: '',
        email: '',
    });

    // Handle Search functionality
    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/users', { search }, { preserveState: true, replace: true });
    };

    // Handle form submission (Create or Edit)
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingUser) {
            put(`/users/${editingUser.id}`, {
                onSuccess: () => { reset(); setEditingUser(null); }
            });
        } else {
            post('/users', {
                onSuccess: () => reset()
            });
        }
    };

    // Handle Activate/Deactivate toggle
    const handleToggle = (user) => {
        router.patch(`/users/${user.id}/toggle`, {}, { preserveScroll: true });
    };

    // Setup edit mode
    const editUser = (user) => {
        setEditingUser(user);
        setData({ name: user.name, email: user.email });
    };

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Manage Users</h1>

            {/* CREATE / EDIT FORM */}
            <div className="bg-white p-6 rounded shadow mb-8">
                <h2 className="text-xl mb-4">{editingUser ? 'Edit User' : 'Create & Invite User'}</h2>
                <form onSubmit={handleSubmit} className="flex gap-4">
                    <div>
                        <input type="text" placeholder="Name" value={data.name} 
                            onChange={e => setData('name', e.target.value)} 
                            className="border p-2 rounded" required />
                        {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                    </div>
                    <div>
                        <input type="email" placeholder="Email" value={data.email} 
                            onChange={e => setData('email', e.target.value)} 
                            className="border p-2 rounded" required />
                        {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
                    </div>
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                        {editingUser ? 'Update User' : 'Send Invite'}
                    </button>
                    {editingUser && (
                        <button type="button" onClick={() => { reset(); setEditingUser(null); }} className="text-gray-600 underline px-4">
                            Cancel
                        </button>
                    )}
                </form>
            </div>

            {/* SEARCH BAR */}
            <form onSubmit={handleSearch} className="mb-4">
                <input type="text" placeholder="Search by name or email..." 
                    value={search} onChange={e => setSearch(e.target.value)} 
                    className="border p-2 rounded w-1/3" />
                <button type="submit" className="ml-2 bg-gray-200 px-4 py-2 rounded">Search</button>
            </form>

            {/* DATA TABLE */}
            <table className="w-full bg-white shadow rounded text-left">
                <thead>
                    <tr className="bg-gray-100 border-b">
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.data.map(user => (
                        <tr key={user.id} className="border-b">
                            <td className="p-4">{user.name}</td>
                            <td className="p-4">{user.email}</td>
                            <td className="p-4">
                                <span className={`px-2 py-1 rounded text-white text-sm ${user.is_active ? 'bg-green-500' : 'bg-red-500'}`}>
                                    {user.is_active ? 'Active' : 'Inactive'}
                                </span>
                            </td>
                            <td className="p-4 space-x-2">
                                <button onClick={() => editUser(user)} className="text-blue-600 underline">Edit</button>
                                <button onClick={() => handleToggle(user)} className="text-gray-600 underline">
                                    {user.is_active ? 'Deactivate' : 'Activate'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* PAGINATION */}
            <div className="mt-4 flex gap-2">
                {users.links.map((link, index) => (
                    <button key={index} 
                        onClick={() => {
                            if (link.url) router.get(link.url, { search }, { preserveState: true });
                        }}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                        className={`px-3 py-1 border rounded ${link.active ? 'bg-blue-600 text-white' : 'bg-white'} ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                        disabled={!link.url}
                    />
                ))}
            </div>
        </div>
    );
}