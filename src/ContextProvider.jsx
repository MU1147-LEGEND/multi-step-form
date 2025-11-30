import { useState } from "react";
import { PersonContext } from "./context";
import personInfo from "./personInfo.json";

const ContextProvider = ({ children }) => {
    const [personalInfo, setPersonalInfo] = useState(personInfo);

    return (
        <PersonContext.Provider value={{ personalInfo, setPersonalInfo }}>
            {children}
        </PersonContext.Provider>
    );
};
export default ContextProvider;
