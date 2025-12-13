import React, { useState } from 'react';
import { TextField } from '../components/inputs/TextField';
import { ProcessButton } from '../components/buttons/ProcessButton';
import {useNavigate} from "react-router-dom";

export const RestorePassword: React.FC = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    const handleSendEmail = async () => {
        if (!email) return;

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            console.log('Verification code sent to:', email);
            // Handle navigation or show success message
        }, 1500);
        navigate('/verify');
    };

    return (
        <div className="min-h-screen flex flex-col items-center px-6 bg-auth">
            <h1 className="text-white text-center text-3xl font-semibold mt-[170px] leading-tight" style={{color:'white', opacity: '.7'}} >
                Enter email that is<br />
                linked to account you<br />
                want to access
            </h1>
            <div className="w-full max-w-[420px] flex flex-col items-center justify-center space-y-4 bg-gray-800/20 backdrop-blur-md rounded-2xl p-8">

                {/* Email Input */}
                <div className="flex flex-col space-y-6 w-full max-w-[320px] mx-auto absolute top-[495px] gap-[10px]">
                    <TextField
                        placeholder="E-mail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                {/* Info Text */}
                <p className="text-white/70 text-sm text-center mb-8" style={{color:'white', opacity: '.6'}} >
                    We will send a 6-digit code to this email
                </p>

                {/* Send Button */}
                <ProcessButton
                    text="Send mail"
                    onClick={handleSendEmail}
                    disabled={!email}
                    loading={loading}
                    height="56px"
                    top={32}
                />
                </div>
            </div>
        </div>
    );
};