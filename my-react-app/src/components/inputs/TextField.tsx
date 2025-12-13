import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface TextFieldProps {
    placeholder: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    width?: string;
    showPasswordToggle?: boolean; // New prop to enable password toggle
}

export const TextField: React.FC<TextFieldProps> = ({
                                                        placeholder,
                                                        type = "text",
                                                        value,
                                                        onChange,
                                                        required = false,
                                                        width,
                                                        showPasswordToggle = false,
                                                    }) => {
    const [showPassword, setShowPassword] = useState(false);

    // Determine actual input type
    const inputType = showPasswordToggle && type === "password"
        ? (showPassword ? "text" : "password")
        : type;

    return (
        <div className="relative w-full">
            <input
                type={inputType}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className={`
                    custom-textfield
                    ${width}
                    px-10 py-5
                    ${showPasswordToggle ? 'pr-12' : 'px-10'}
                    rounded-[32px]
                    bg-transparent
                    border border-white/20
                    !text-white
                    placeholder-white
                    focus:border-blue-400 focus:ring-2 focus:ring-blue-400
                    focus:outline-none
                    shadow-inner shadow-black/20
                    backdrop-blur-md
                    transition-all
                    w-full
                `}
                style={{ colorScheme: 'dark' }}
            />

            {/* Password Toggle Button */}
            {showPasswordToggle && type === "password" && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute text-white hover:text-white/80 transition-colors bg-transparent right-[3px] top-[2px]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    style={{ color: 'white',border: 'none' }}
                >
                    {showPassword ? (
                        <EyeOff size={17} />
                    ) : (
                        <Eye size={17} />
                    )}
                </button>
            )}
        </div>
    );
};