import { useState } from "react";
import { ChooseButton } from "../components/buttons/ChooseButton.tsx";
import { useNavigate } from "react-router-dom";
import {ProcessButton} from "../components/buttons/ProcessButton.tsx";

interface ChoiceOption {
    id: string;
    icon: React.ReactNode;
    label: string;
}

interface WhoAreYouProps {
    title: string;
    options: ChoiceOption[];
    onSelect?: (selectedId: string) => void;
    orientation?: "vertical" | "horizontal";
    gap?: number;
    headerTop?: number | string;
    buttonsTop?: number | string;
    shouldBeButtons?: boolean;
}

export default function WhoAreYou({
                                      title,
                                      options,
                                      onSelect,
                                      orientation = "vertical",
                                      gap = 16,
                                      headerTop = 150,
                                      buttonsTop = 280,
                                      shouldBeButtons = true,
                                  }: WhoAreYouProps) {
    const [selected, setSelected] = useState<string>("");

    const normalize = (v: number | string) =>
        typeof v === "number" ? `${v}px` : v;

    const handleSelect = (id: string) => {
        setSelected(id);        // PASSES ESLINT — this is needed
        onSelect?.(id);
    };

    const navigate = useNavigate();

    const handleContinue = () => {
        if (selected) {
            navigate('/signIn');
        } else {
            alert('Please select an option first');
        }
    };


    return (
        <div className="min-h-screen w-full flex flex-col items-center bg-auth from-slate-700 via-slate-900 to-teal-900 text-white px-6 relative">

            {/* Header */}
            <h1
                className="text-3xl font-semibold text-center absolute left-1/2 -translate-x-1/2"
                style={{
                    color: "white",
                    opacity: 0.6,
                    top: normalize(headerTop),
                }}
            >
                {title}
            </h1>

            {/* Buttons */}
            <div
                className={`
          flex items-center absolute left-1/2 -translate-x-1/2
          ${orientation === "vertical" ? "flex-col" : "flex-row"}
        `}
                style={{
                    top: normalize(buttonsTop),
                    gap: `${gap}px`,
                }}
            >
                {options.map((option) => (
                    <ChooseButton
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        selected={selected === option.id}
                        icon={option.icon}
                        label={option.label}
                    />
                ))}
            </div>
            {shouldBeButtons ? <ProcessButton type={'submit'} text={"Continue"} top={750} onClick={handleContinue}/> : null}
        </div>
    );
}
