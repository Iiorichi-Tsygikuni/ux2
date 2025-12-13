import { useState } from "react";
import { Link } from "react-router-dom";
import {TextField} from "../components/inputs/TextField.tsx";
import {ProcessButton} from "../components/buttons/ProcessButton.tsx";

export default function SignIn() {
    //const { signIn } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    //const [err, setErr] = useState<string | null>(null);
    //const [loading, setLoading] = useState(false);

/*    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErr(null);
        setLoading(true);
        try {
            await signIn(email, password);
        } catch (e: any) {
            setErr(e.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };*/

    return (
        // hide on >=md so this file is mobile-only
        <div className="sm:hidden flex flex-col items-center justify-start bg-auth max-w-[680px] relative text-white">



            <div className="w-full max-w-[420px] px-6 pt-5 pb-8 flex flex-col items-center z-10">
                <h1 className="text-[32px] leading-[36px] font-semibold absolute top-[100px] left-1/2 -translate-x-1/2 z-20"  style={{ color: 'white',opacity:0.7 }}>Sign in</h1>
                {/* big frosted avatar */}
                <div className="relative w-full min-h-screen flex items-center justify-center bg-gray-900 px-6">
                    {/* Big frosted avatar */}{/* Big frosted avatar */}
                    <div
                        className="w-60 h-60 rounded-full flex items-center justify-center absolute top-[250px] left-1/2 -translate-x-1/2"
                        style={{
                            background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))",
                            backdropFilter: "blur(15px)",
                            WebkitBackdropFilter: "blur(15px)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            boxShadow: "0 10px 25px rgba(0,0,0,0.6), inset 0 -10px 20px rgba(0,0,0,0.5)",
                        }}
                    >
                        <svg width="144" height="144" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2">
                            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                            <path d="M6 20a6 6 0 0 1 12 0" />
                        </svg>
                    </div>

                    {/* Form */}
                    <form
                        //onSubmit={submit}
                        className="w-full max-w-[420px] flex flex-col items-center justify-center space-y-4 bg-gray-800/20 backdrop-blur-md rounded-2xl p-8 mt-[80px]"
                    >
                        <div className="flex flex-col space-y-[25px] w-full max-w-[300px] mb-[5px] mt-[50px]">
                            <TextField placeholder="Email" type={"email"} value={email} onChange={e => setEmail(e.target.value)} required/>
                            <TextField
                                placeholder="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                width="w-full"
                                showPasswordToggle={true}
                            />
                        </div>


                        <div className="w-full flex justify-end mb-[30px] max-w-[300px]">
                            <Link to="/forgot" className="text-[10px] !text-blue-150">Forgot password?</Link>
                        </div>
                        {/*{err && <div className="!text-red-300 text-sm">{err}</div>}*/}

                        <ProcessButton
                            text="Continue"
                            type="submit"
                            height="50px"
                        />

                        <div className="text-center mt-[30px] text-sm" style={{ color: 'white' }}>
                            Don't have an account? <Link to="/signup" className="!text-blue-300" style={{ color: '#93c5fd' }}>Sign up for free</Link>
                        </div>
                    </form>
                </div>


                {/* bottom handle */}
                <div className="mt-8 flex justify-center w-full">
                    <div className="w-28 h-1.5 rounded-full bg-white/20" />
                </div>
            </div>
        </div>
    );
}
