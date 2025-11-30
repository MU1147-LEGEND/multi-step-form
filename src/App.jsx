import { useContext } from "react";
import { PersonContext } from "./context";
import NavigatorBTN from "./components/NavigatorBTN";

const App = () => {
    const { personalInfo, setPersonalInfo } = useContext(PersonContext);

    return (
        <div className="w-4/5 m-auto py-10 h-screen flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-5">
                Welcome to multi-step form
            </h1>
            <NavigatorBTN prev={null} next="/personal" />
        </div>
    );
};
export default App;
