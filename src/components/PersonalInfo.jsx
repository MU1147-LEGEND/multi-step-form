import { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";
import { PersonContext } from "../context";
import MaritalStatus from "./MaritalStatus";
import NavigatorBTN from "./NavigatorBTN";
import { useEffect } from "react";

const PersonalInfo = () => {
    const { personalInfo, setPersonalInfo } = useContext(PersonContext);

    const fullNameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);

    const [maritalStatus, setMaritalStatus] = useState("");

    const handleMaritalStatusChange = (status) => {
        setMaritalStatus(status);
    };

    const handleValidation = () => {
        const fullName = fullNameRef.current?.value.trim();
        const email = emailRef.current?.value.trim();

        // Validate required fields
        if (!fullName) {
            toast.error("Full Name is required!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }
        if (!email) {
            toast.error("Email is required!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error("Please enter a valid email!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }

        // Validate marital status
        if (!maritalStatus) {
            toast.error("Please select your marital status!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }

        // Update context with valid data
        setPersonalInfo((prev) => ({
            ...prev,
            name: fullName,
            email: email,
            phone: phoneRef.current?.value.trim(),
            maritalStatus: maritalStatus,
        }));

        // All validations passed
        return true;
    };

    return (
        <div className=" gap-4 h-screen w-4/5 m-auto py-10">
            <form className="flex flex-col gap-4 py-5">
                <div>
                    <label
                        htmlFor="full_name"
                        className="block mb-2.5 text-sm font-medium text-heading"
                    >
                        Full Name
                    </label>
                    <input
                        ref={fullNameRef}
                        type="text"
                        id="full_name"
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs"
                        placeholder="John"
                    />
                </div>
                <div>
                    <label
                        htmlFor="email"
                        className="block mb-2.5 text-sm font-medium text-heading"
                    >
                        Email
                    </label>
                    <input
                        ref={emailRef}
                        type="email"
                        id="email"
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-md block w-full px-3 py-2.5 shadow-xs"
                        placeholder="john@example.com"
                    />
                </div>
                <div>
                    <label
                        htmlFor="phone"
                        className="block mb-2.5 text-sm font-medium text-heading"
                    >
                        Phone
                    </label>
                    <input
                        ref={phoneRef}
                        type="phone"
                        id="phone"
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-md block w-full px-3 py-2.5 shadow-xs"
                        placeholder="+88017XXXXXX"
                    />
                </div>

                <MaritalStatus onStatusChange={handleMaritalStatusChange} />
            </form>
            <NavigatorBTN prev="/" next="/address" onNext={handleValidation} />
        </div>
    );
};
export default PersonalInfo;
