import { useState } from "react";
import { useNavigate } from "react-router";

const NavigatorBTN = ({ prev, next, onNext }) => {
    const navigate = useNavigate();
    const [isLast] = useState(!next);

    const handlePrev = () => {
        navigate(prev);
    };
    const handleNext = () => {
        // If onNext callback exists, call it and wait for validation
        if (onNext) {
            const isValid = onNext();
            if (!isValid) return; // Stop navigation if validation fails
        }
        navigate(next);
        console.log();
    };
    return (
        <div className="flex justify-between gap-5 fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-white w-4/5 max-w-3xl shadow-lg">
            <button
                className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed`}
                onClick={handlePrev}
                disabled={!prev}
            >
                Previous
            </button>
            <hr className="border-2 border-b-blue-300 opacity-50 w-full absolute top-1/2 left-0 transform -translate-y-1/2 -z-10" />
            <button
                type="submit"
                className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed`}
                onClick={handleNext}
                disabled={!isLast && !next}
            >
                {isLast ? "Submit" : "Next"}
            </button>
        </div>
    );
};
export default NavigatorBTN;
