import React, { useState } from "react";
import Button from "@mui/material/Button";

export default function TextSwitcher() {
    const [textChang, setTextChang] = useState(false);

    const texts = ["Olá, mundo!", "Hello, world!"];
    const buttonText = ["mudar", "chang"];

    const chang = () => {
        setTextChang(!textChang);
    };

    return (
        <>
            <div className="w-md h-100 bg-blue-100 rounded-3xl p-6 flex flex-col  border-3 border-blue-500">
                <div className="w-full p-2 flex flex-1 items-center justify-center">
                    <h1 className="text-8xl">
                        {textChang ? texts[0] : texts[1]}
                    </h1>
                </div>
                <div className="w-full bg-black p-6 flex flex-none items-center justify-center rounded-xl gap-4">
                    <Button onClick={chang} variant="contained" size="large">
                        {textChang ? buttonText[0] : buttonText[1]}
                    </Button>
                </div>
            </div>
        </>
    );
}
