"use client";

import { useState, useEffect } from "react";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;    
};

export default function UsersClient() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchUsers() {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if(!response.ok) throw new Error("Failed to fetch users");
                const data = await response.json();
                setUsers(data);
            } catch(err) {
                setError("Failed to fecth users");
                if(err instanceof Error) {
                    setError(`Failed to fatch users : ${err.message}`);
                }
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, [])

    if(loading) {
        return (
            <div>Loading...</div>
        )
    }
    if(error) {
        return (
            <div>{error}</div>
        )
    }


    return (
        <div className="w-1/2 bg-black">
            <h2 className="w-full text-center text-white">User Client</h2>
            <ul className="space-y-4 p-4">
                {users.map((user) => (
                    <li key={user.id} className="p-2 bg-white shadow-md rounded-lg text-gray-700">
                        {user.name} ({user.email})
                    </li>
                ))}
            </ul>
        </div>
    )
}


