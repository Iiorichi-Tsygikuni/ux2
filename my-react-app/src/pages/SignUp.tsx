import React, { useState } from 'react';
import { TextField } from '../components/inputs/TextField';
import WhoAreYou from "./WhoAreYou.tsx";
import { Baby, User } from "lucide-react";
import {ProcessButton} from "../components/buttons/ProcessButton.tsx";
import {useNavigate} from "react-router-dom";

export const SignUp: React.FC = () => {
    const [userType, setUserType] = useState<'parent' | 'child' | null>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');

    const options = [
        {
            id: 'parent',
            icon: <User size={72} strokeWidth={1.2} className="text-slate-300/80" />,
            label: 'Parent'
        },
        {
            id: 'child',
            icon: <Baby size={72} strokeWidth={1.2} className="text-slate-300/80" />,
            label: 'Child'
        }
    ];

    const handler = useNavigate();

    const handleRegistration = () =>{
        if(handleSignUp() === 1){
            return;
        }
        if(userType === 'parent'){
            handler('/parent-ui')
        }else{
            handler('/child-ui')
        }
    }


    const handleSignUp = () => {
        if (password !== repeatPassword) {
            alert('Passwords do not match!');
            return 1;
        }
        console.log('Sign up:', { userType, email, password });
        return 0;
    };

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-start px-6 bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900
                    overflow-y-auto pb-24">
            <div className="w-full max-w-lg flex flex-col items-center pt-6">
                <WhoAreYou
                    options={options}
                    title="Sign Up"
                    orientation="horizontal"
                    gap={20}
                    shouldBeButtons={false}
                    onSelect={(id) => setUserType(id as 'parent' | 'child')
                    }
                />
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSignUp} className="w-full max-w-[420px] flex flex-col items-center justify-center space-y-4 bg-gray-800/20 backdrop-blur-md rounded-2xl p-8">
                <div className="flex flex-col space-y-6 w-full max-w-[320px] mx-auto absolute top-[495px] gap-[10px]">
                    <TextField
                        placeholder="E-mail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        width="w-full"
                    />

                    <TextField
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        width="w-full"
                        showPasswordToggle={true}
                    />

                    <TextField
                        placeholder="Repeat password"
                        type="password"
                        value={repeatPassword}
                        onChange={(e) => setRepeatPassword(e.target.value)}
                        required
                        width="w-full"
                        showPasswordToggle={true}
                    />
                    <ProcessButton type={'submit'} text={"Register"} top={250} onClick={handleRegistration}/>
                </div>

            </form>
        </div>
    );
};
