import {useState} from 'react';
import {useRouter} from "next/router";

export default function login()
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const router = useRouter();

    const handleLogin = () => {
        if(email === "anand@test.com" && password === "1234")
        {
            localStorage.setItem("isAuth", "true");
            {
                router.push("/notes");
            }
        }
        else
        {
            setError("Invalid Credentials");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center">Login</h2>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button onClick={handleLogin} className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
                {error && <p className="text-red-500 text-center">{error}</p>}
            </div>
        </div>
    );
}