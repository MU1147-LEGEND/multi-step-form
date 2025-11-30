import { useState } from "react";

const MaritalStatus = ({ onStatusChange }) => {
    const [maritalStatus, setMaritalStatus] = useState("");

    const handleMaritalStatusChange = (e) => {
        const status = e.target.value;
        setMaritalStatus(status);
        // Notify parent component of the change
        if (onStatusChange) {
            onStatusChange(status);
        }
    };

    return (
        <>
            <h2>Marital Status</h2>
            <div className="flex gap-4">
                <div>
                    <input
                        type="radio"
                        id="married"
                        value="married"
                        checked={maritalStatus === "married"}
                        onChange={handleMaritalStatusChange}
                        name="marital-status"
                        className="married sr-only"
                    />
                    <label
                        htmlFor="married"
                        className={`block text-sm font-medium text-heading border p-2 rounded-md cursor-pointer select-none hover:bg-gray-700 transition-all duration-500`}
                        style={{
                            backgroundColor:
                                maritalStatus === "married" ? "#34ace0" : "",
                        }}
                    >
                        Married
                    </label>
                </div>

                <div>
                    <input
                        type="radio"
                        id="single"
                        value="single"
                        checked={maritalStatus === "single"}
                        name="marital-status"
                        className="single sr-only"
                        onChange={handleMaritalStatusChange}
                    />
                    <label
                        htmlFor="single"
                        className={`block mb-2.5 text-sm font-medium text-heading border p-2 rounded-md cursor-pointer select-none hover:bg-gray-700 transition-all duration-500`}
                        style={{
                            backgroundColor:
                                maritalStatus === "single" ? "#34ace0" : "",
                        }}
                    >
                        Single
                    </label>
                </div>
            </div>
        </>
    );
};
export default MaritalStatus;
