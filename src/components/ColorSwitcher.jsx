import React, { useState } from "react";
import Button from "@mui/material/Button";

export default function ColorSwitcher() {
    const [color, setColor] = useState(false);

    const corFundo = color ? "bg-rose-700" : "bg-sky-700";
    const corBotao = color ? "error" : "primary";

    const switchColor = () => {
        setColor(!color);
    };

    return (
        <>
            <div className="w-md h-100 bg-blue-100 rounded-3xl p-6 flex flex-col  border-3 border-blue-500">
                <div className="w-full p-2 flex flex-1 items-center justify-center">
                    <div className={`h-52 w-52 rounded-3xl ${corFundo}`}></div>
                </div>
                <div className="w-full bg-black p-6 flex flex-none items-center justify-center rounded-xl gap-4">
                    <Button
                        onClick={switchColor}
                        variant="contained"
                        size="large"
                        color={corBotao}
                    >
                        switch
                    </Button>
                </div>
            </div>
        </>
    );
}
