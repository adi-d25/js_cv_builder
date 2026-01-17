import { useState } from "react";
// import { dateFormat } from "dateformat";
import dateFormat from "dateformat";

function HandleSchoolName({ name, handleChange, isEdit }) {
    const handleOnSubmit = (e) => {
        let name = e.target.value;
        handleChange(name);
    };

    return (
        <>
            <input
                className="school-input"
                disabled={!isEdit}
                type="text"
                value={name}
                onChange={handleOnSubmit}
                placeholder="School Name"
                required
            />
        </>
    );
}

function HandleMajors({ name, handleChange, isEdit }) {
    const handleOnSubmit = (e) => {
        let majors = e.target.value;
        handleChange(majors);
    };

    return (
        <>
            <input
                className="major-input"
                disabled={!isEdit}
                type="text"
                value={name}
                placeholder="Enter Majors"
                onChange={handleOnSubmit}
            />
        </>
    );
}

function HandleGraduationDate({ date, handleChange, isEdit }) {
    const handleOnSubmit = (e) => {
        let gradDate = e.target.value;
        console.log("test date:", gradDate);
        handleChange(gradDate);
    };

    return (
        <>
            <label className="graduation-label">Graduated / Expected:</label>
            <input
                className="graduation-input"
                disabled={!isEdit}
                type="date"
                value={date}
                onChange={handleOnSubmit}
                required
            />
        </>
    );
}

function Education({ isEdit }) {
    const [schoolName, setSchoolName] = useState("");
    const [majorsTitle, setmajorsTitle] = useState("");
    const [graduationDate, setGraduationDate] = useState("");

    return (
        <>
            <h2>Education</h2>

            {isEdit ? (
                <>
                    <HandleSchoolName
                        name={schoolName}
                        handleChange={setSchoolName}
                        isEdit={isEdit}
                    />
                    <HandleMajors
                        name={majorsTitle}
                        handleChange={setmajorsTitle}
                        isEdit={isEdit}
                    />
                    <div className="graduation-input-wrapper">
                        <HandleGraduationDate
                            date={graduationDate}
                            handleChange={setGraduationDate}
                            isEdit={isEdit}
                        />
                    </div>
                </>
            ) : (
                <DisplayEducation
                    schoolName={schoolName}
                    majors={majorsTitle}
                    graduationDate={graduationDate}
                />
            )}
        </>
    );
}

function DisplayEducation({ schoolName, majors, graduationDate }) {
    let formatted = dateFormat(graduationDate, "mmmm, yyyy");
    return (
        <>
            <div className="education-item">
                <div className="school">{schoolName}</div>
                <div className="major">{majors}</div>
                <div className="graduation">{formatted}</div>
            </div>
        </>
    );
}
export { Education };
