import React, { useState } from 'react';
import { TextField } from '../components/inputs/TextField';
import WhoAreYou from "./WhoAreYou.tsx";
import { Baby, User } from "lucide-react";
import {ProcessButton} from "../components/buttons/ProcessButton.tsx";
import {useNavigate} from "react-router-dom";

export const SignUp: React.FC = () => {
    // give a default initial value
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
        handleSignUp();
        if(userType === 'parent'){
            handler('/parent-ui')
        }else{
            handler('/child-ui')
        }
    }


    const handleSignUp = () => {
        if (password !== repeatPassword) {
            alert('Passwords do not match!');
            return;
        }
        console.log('Sign up:', { userType, email, password });
        // add sign up logic
    };

    return (
        // make the whole page scrollable and give bottom padding so inputs are reachable on mobile
        <div className="min-h-screen w-full flex flex-col items-center justify-start px-6 bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900
                    overflow-y-auto pb-24">
            {/* Header / selector area */}
            <div className="w-full max-w-lg flex flex-col items-center pt-6">
                {/* Don't pass huge top values here; if WhoAreYou relies on absolute positioning reduce them,
            or remove these props and let WhoAreYou layout naturally. */}
                <WhoAreYou
                    options={options}
                    title="Sign Up"
                    orientation="horizontal"
                    gap={20}
                    shouldBeButtons={false}
                    // try removing or lowering these if WhoAreYou uses absolute positioning
                    // headerTop={20} buttonsTop={90}
                    onSelect={(id) => setUserType(id as 'parent' | 'child')
                    }
                />
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSignUp} className="w-full max-w-[420px] flex flex-col items-center justify-center space-y-4 bg-gray-800/20 backdrop-blur-md rounded-2xl p-8">
                {/* remove the huge manual top margin and keep the field block compact */}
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
                    />
                    <ProcessButton type={'submit'} text={"Register"} top={250} onClick={handleRegistration}/>
                </div>

            </form>
        </div>
    );
};
