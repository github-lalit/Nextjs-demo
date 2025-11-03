type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;    
};

export default async function UsersServer() {
    await new Promise((resolve) => setInterval(resolve, 2000));

    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();

    return (
        <div className="w-1/2 bg-black">
            <h2 className="w-full text-center text-white">User Server :- loading and error is automaticaly set in next js</h2>
            <ul className="space-y-4 p-4">
                {users.map((user: User) => (
                    <li key={user.id} className="p-2 bg-white shadow-md rounded-lg text-gray-700">
                        {user.name} ({user.email})
                    </li>
                ))}
            </ul>
        </div>
    )
}