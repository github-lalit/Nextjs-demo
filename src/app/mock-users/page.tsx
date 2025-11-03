// import Image from 'next/image';
// For create mock Api :- https://mockapi.io/

import { revalidatePath } from "next/cache";
import { auth, currentUser } from "@clerk/nextjs/server";

type MockUsers = {
    id: number;
    name: string;    
};

export default async function MockUsers() {
    // await new Promise((resolve) => setInterval(resolve, 2000));
    
    const authObj = await auth();
    const userObj = await currentUser();

    console.log({ authObj, userObj });

    const response = await fetch('https://69079d5bb1879c890eda48e3.mockapi.io/users');
    const users = await response.json();

    async function addUser(formData:FormData) {
        "use server";
        const name = formData.get("name")
        const res = await fetch('https://69079d5bb1879c890eda48e3.mockapi.io/users', {
            method: "POST",
            headers: {
                "content-Type": "application/json",
                // Authorization: "Bearer YOUR_PRIVATE_KEY"
            },
            body: JSON.stringify({ name }),
        })
        const newUser = await res.json();
        revalidatePath("/mock-users")
        console.log(newUser);
    }

    return (
        <div className="w-full bg-black">
            <div className='w-full p-4'>
                <form action={addUser} className='mb-4'>
                    <input type="text" name="name" required className='border text-white border-cyan-50 p-2 mr-2' />
                    <button type='submit' className='btn bg-blue-400 p-2 rounded'>Add User</button>
                </form>
            </div>
            <h2 className="w-full text-center text-white">User Server :- loading and error is automaticaly set in next js</h2>
            <ul className="space-y-4 p-4 flex flex-wrap gap-2">
                {users.map((user: MockUsers) => (
                    <li key={user.id} className="w-1/4 p-2 m-0 bg-white shadow-md rounded-lg text-gray-700">
                        {user.name} 
                        {/* <Image height={150} src={user.avatar} alt="" /> */}
                    </li>
                ))}
            </ul>
        </div>
    )
}
