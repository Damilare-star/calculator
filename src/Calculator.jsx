
 import React, { useState } from "react";

export default function Calculator() {
    const [input, setInput] = useState("0");

    const handleClick = (value) => {
        if (input === "0") {
            setInput(value);
        } else {
            setInput(input + value);
        }
    };

    const clearInput = () => {
        setInput("0");
    };

    const calculateResult = () => {
        try {
            const result = eval(input);
            setInput(result.toString());
        } catch {
            setInput("Error");
        }
    };

    const Button = ({ label, onClick, className }) => (
        <button
            onClick={onClick}
            className={`text-2xl font-medium rounded-full flex items-center justify-center
      active:scale-90 transition-transform duration-100 ${className}`}
        >
            {label}
        </button>
    );

    return (
        <div className="flex items-center justify-center min-h-screen bg-black">
            <div className="w-[350px] bg-black p-5 rounded-3xl">

                {/* Display */}
                <div className="text-white text-right text-6xl font-light mb-6 pr-2">
                    {input}
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-4 gap-4">

                    {/* Row 1 */}
                    <Button label="AC" onClick={clearInput} className="bg-gray-400 text-black h-20" />
                    <Button label="+/-" onClick={() => handleClick("-")} className="bg-gray-400 text-black h-20" />
                    <Button label="%" onClick={() => handleClick("%")} className="bg-gray-400 text-black h-20" />
                    <Button label="÷" onClick={() => handleClick("/")} className="bg-orange-500 text-white h-20" />

                    {/* Row 2 */}
                    <Button label="7" onClick={() => handleClick("7")} className="bg-gray-700 text-white h-20" />
                    <Button label="8" onClick={() => handleClick("8")} className="bg-gray-700 text-white h-20" />
                    <Button label="9" onClick={() => handleClick("9")} className="bg-gray-700 text-white h-20" />
                    <Button label="×" onClick={() => handleClick("*")} className="bg-orange-500 text-white h-20" />

                    {/* Row 3 */}
                    <Button label="4" onClick={() => handleClick("4")} className="bg-gray-700 text-white h-20" />
                    <Button label="5" onClick={() => handleClick("5")} className="bg-gray-700 text-white h-20" />
                    <Button label="6" onClick={() => handleClick("6")} className="bg-gray-700 text-white h-20" />
                    <Button label="−" onClick={() => handleClick("-")} className="bg-orange-500 text-white h-20" />

                    {/* Row 4 */}
                    <Button label="1" onClick={() => handleClick("1")} className="bg-gray-700 text-white h-20" />
                    <Button label="2" onClick={() => handleClick("2")} className="bg-gray-700 text-white h-20" />
                    <Button label="3" onClick={() => handleClick("3")} className="bg-gray-700 text-white h-20" />
                    <Button label="+" onClick={() => handleClick("+")} className="bg-orange-500 text-white h-20" />

                    {/* Row 5 */}
                    <button
                        onClick={() => handleClick("0")}
                        className="col-span-2 bg-gray-700 text-white h-20 rounded-full flex items-center justify-start pl-8 text-2xl font-medium active:scale-90 transition-transform duration-100"
                    >
                        0
                    </button>

                    <Button label="." onClick={() => handleClick(".")} className="bg-gray-700 text-white h-20" />
                    <Button label="=" onClick={calculateResult} className="bg-orange-500 text-white h-20" />

                </div>
            </div>
        </div>
    );
}
