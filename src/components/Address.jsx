import { useContext, useRef } from "react";
import { toast } from "react-toastify";
import { PersonContext } from "../context";
import NavigatorBTN from "./NavigatorBTN";

const Address = () => {
    const { setPersonalInfo } = useContext(PersonContext);
    const countryRef = useRef(null);
    const stateRef = useRef(null);
    const cityRef = useRef(null);

    const handleValidation = () => {
        const country = countryRef.current?.value;
        const state = stateRef.current?.value.trim();
        const city = cityRef.current?.value.trim();

        if (!country) {
            toast.error("Please select your country!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }
        if (!state) {
            toast.error("Please enter your state!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }
        if (!city) {
            toast.error("Please enter your city!", {
                position: "top-right",
                autoClose: 3000,
            });
            return false;
        }

        // Update context with valid data
        setPersonalInfo((prev) => ({
            ...prev,
            address: { country, state, city },
        }));

        // All validations passed
        return true;
    };
    return (
        <div className=" gap-4 h-screen w-4/5 m-auto py-10">
            <form className="flex flex-col gap-4 py-5">
                <div>
                    <label
                        htmlFor="country"
                        className="block mb-2.5 text-sm font-medium text-heading"
                    >
                        Country
                    </label>
                    <select
                        id="country"
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                        ref={countryRef}
                        defaultValue=""
                    >
                        <option disabled value="">
                            Select your country
                        </option>
                        <option value="bd">Bangladesh</option>
                        <option value="us">United States</option>
                        <option value="ca">Canada</option>
                        <option value="uk">United Kingdom</option>
                        <option value="au">Australia</option>
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="state"
                        className="block mb-2.5 text-sm font-medium text-heading"
                    >
                        State
                    </label>
                    <input
                        ref={stateRef}
                        type="text"
                        id="state"
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs"
                        placeholder="state"
                    />
                </div>
                <div>
                    <label
                        htmlFor="city"
                        className="block mb-2.5 text-sm font-medium text-heading"
                    >
                        City
                    </label>
                    <input
                        ref={cityRef}
                        type="text"
                        id="city"
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-md focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs"
                        placeholder="city"
                    />
                </div>
            </form>

            <NavigatorBTN
                prev="/personal"
                next="/submitted"
                onNext={handleValidation}
            />
        </div>
    );
};
export default Address;
