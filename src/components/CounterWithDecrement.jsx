import React, { useState } from "react";
import Button from "@mui/material/Button";

export default function CounterWithDecrementx() {
    const [conut, setCount] = useState(0);

    const somar = () => {
        setCount(conut + 1);
    };

    const subtrair = () => {
        setCount(conut - 1);
    };

    return (
        <>
            <div className="w-md h-100 bg-blue-100 rounded-3xl p-6 flex flex-col  border-3 border-blue-500">
                <div className="w-full p-2 flex flex-1 items-center justify-center">
                    <h1 className="text-8xl">{conut}</h1>
                </div>
                <div className="w-full bg-black p-6 flex flex-none items-center justify-center rounded-xl gap-4">
                    <Button onClick={somar} variant="contained" size="large">
                        +1
                    </Button>

                    <Button onClick={subtrair} variant="contained" size="large">
                        -1
                    </Button>
                </div>
            </div>
        </>
    );
}
