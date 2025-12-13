import React, { useState, useRef, useEffect } from 'react';
import { ProcessButton } from '../components/buttons/ProcessButton';
import {useNavigate} from "react-router-dom";

export const Verify: React.FC = () => {
    const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        // Focus first input on mount
        inputRefs.current[0]?.focus();
    }, []);

    const handleChange = (index: number, value: string) => {
        // Only allow numbers
        if (value && !/^\d$/.test(value)) return;

        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            // Focus previous input on backspace if current is empty
            inputRefs.current[index - 1]?.focus();
        }
    };

    const secret_code = "123456";

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6);

        if (!/^\d+$/.test(pastedData)) return;

        const newCode = [...code];
        pastedData.split('').forEach((char, index) => {
            if (index < 6) {
                newCode[index] = char;
            }
        });
        setCode(newCode);

        // Focus last filled input
        const lastIndex = Math.min(pastedData.length, 5);
        inputRefs.current[lastIndex]?.focus();
    };

    const navigate = useNavigate();

    const handleVerify = async () => {
        const verificationCode = code.join('');
        if (verificationCode.length !== 6) return;

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            console.log('Verification code:', verificationCode);
            if(secret_code === verificationCode) {
                navigate('/signin');
            }
            // Handle navigation or verification logic
        }, 1500);
    };

    const isCodeComplete = code.every(digit => digit !== '');

    return (
        <div className="min-h-screen bg-auth flex  justify-center px-6">
            <div className="w-full max-w-md flex flex-col items-center">
                {/* Header Text */}
                <h1 className="text-white text-center text-2xl font-semibold mb-[120px] mt-[250px] leading-tight" style={{color: 'white',opacity:'0.7'}}>
                    Enter 6-digit code sent to<br />
                    your email
                </h1>

                {/* Code Input Boxes */}
                <div className="flex gap-[8px] h-[50px]  mb-[80px]">
                    {code.map((digit, index) => (
                        <React.Fragment key={index}>
                            <input
                                ref={(el) => { inputRefs.current[index] = el; }}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                className="h-12 rounded-lg bg-white/10 border border-white/20 text-white text-center text-xl font-medium focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:outline-none backdrop-blur-md transition-all"
                                style={{ width: '50px', colorScheme: 'dark' , borderRadius: '10px' }}
                            />
                            {index === 2 && <div className="w-3" />}
                        </React.Fragment>
                    ))}
                </div>

                {/* Verify Button */}
                <div className="w-full flex justify-center">
                    <ProcessButton
                        text="Verify"
                        onClick={handleVerify}
                        disabled={!isCodeComplete}
                        loading={loading}
                        height="56px"
                        top={32}
                    />
                </div>
            </div>
        </div>
    );
};