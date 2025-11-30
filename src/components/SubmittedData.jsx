import { useContext } from "react";
import { PersonContext } from "../context";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const SubmittedData = () => {
    const { personalInfo } = useContext(PersonContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (personalInfo.name.trim() === "") {
            navigate("/personal");
        }
    }, []);

    console.log();

    return (
        <div>
            <h1>Form submission result</h1>

            <pre>{JSON.stringify(personalInfo, null, 2)}</pre>
        </div>
    );
};
export default SubmittedData;
