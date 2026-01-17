import { useState } from "react";

import { GeneralInfo } from "./general_info.jsx";
import { WorkExperience } from "./work_exp.jsx";
import { Education } from "./educational.jsx";

function App() {
    const [isEdit, setIsEdit] = useState(true);

    const handleOnSubmit = (e) => {
        e.preventDefault();
        setIsEdit(false);
    };

    return (
        <>
            <form onSubmit={handleOnSubmit} className="contact-form">
                <GeneralInfo isEdit={isEdit} setIsEdit={setIsEdit} />
                <WorkExperience isEdit={isEdit} setIsEdit={setIsEdit} />
                <Education isEdit={isEdit} setIsEdit={setIsEdit} />
                <div className="form-actions">
                    <button className="btn btn-primary">Done</button>
                </div>
            </form>
            <button
                className="btn btn-secondary"
                onClick={() => setIsEdit(true)}
            >
                Edit
            </button>
        </>
    );
}

export { App };
