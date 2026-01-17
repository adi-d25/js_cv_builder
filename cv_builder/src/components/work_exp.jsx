import { useState } from "react";
import dateFormat from "dateformat";

function HandleBasicInfo({ name, setName, position, setPosition, isEdit }) {
    const handleNameOnSubmit = (e) => {
        let compName = e.target.value;
        setName(compName);
    };

    const handlePositionOnSubmit = (e) => {
        let pos = e.target.value;
        setPosition(pos);
    };

    return (
        <>
            <input
                disabled={!isEdit}
                type="text"
                value={name}
                onChange={handleNameOnSubmit}
                placeholder="Company Name"
                className="company-input"
                required
            />

            <input
                disabled={!isEdit}
                type="text"
                value={position}
                onChange={handlePositionOnSubmit}
                placeholder="Position"
                className="position-input"
                required
            />
        </>
    );
}

function HandleResponsibility({ responsibility, setResponsibility, isEdit }) {
    const handleOnSubmit = (e) => {
        let res = e.target.value;
        setResponsibility(res);
    };

    return (
        <>
            <input
                className="responsibility-textarea"
                disabled={!isEdit}
                type="text"
                value={responsibility}
                onChange={handleOnSubmit}
                placeholder="Enter Responsibility"
                required
            />
        </>
    );
}

function HandleWorkDate({
    workDate,
    setWorkDate,
    workEndDate,
    setWorkEndDate,
    isEdit,
}) {
    const HandleWorkDateOnSubmit = (e) => {
        let date = e.target.value;
        setWorkDate(date);
    };

    const handleEndDateOnSubmit = (e) => {
        let date = e.target.value;
        setWorkEndDate(date);
    };
    return (
        <>
            <input
                className="date-input"
                disabled={!isEdit}
                type="date"
                value={workDate}
                onChange={HandleWorkDateOnSubmit}
                placeholder="Enter Start Date"
                required
            />

            <input
                className="date-input"
                disabled={!isEdit}
                type="date"
                value={workEndDate}
                onChange={handleEndDateOnSubmit}
                placeholder="Enter End Date"
                required
            />
        </>
    );
}

function WorkExperience({ isEdit }) {
    const [name, setName] = useState("");
    const [postion, setPosition] = useState("");
    const [responsibility, setResponsibility] = useState("");
    const [workDate, setWorkDate] = useState("");
    const [workEndDate, setWorkEndDate] = useState("");

    return (
        <>
            <h2>Experience</h2>

            {isEdit ? (
                <>
                    <div className="company-inputs">
                        <HandleBasicInfo
                            name={name}
                            setName={setName}
                            position={postion}
                            setPosition={setPosition}
                            isEdit={isEdit}
                        />
                    </div>

                    <div className="responsibility-input">
                        <HandleResponsibility
                            responsibility={responsibility}
                            setResponsibility={setResponsibility}
                            isEdit={isEdit}
                        />
                    </div>

                    <div className="date-inputs">
                        <HandleWorkDate
                            workDate={workDate}
                            setWorkDate={setWorkDate}
                            workEndDate={workEndDate}
                            setWorkEndDate={setWorkEndDate}
                            isEdit={isEdit}
                        />
                    </div>
                </>
            ) : (
                <DisplayExperience
                    name={name}
                    position={postion}
                    responsibility={responsibility}
                    workDate={workDate}
                    workEndDate={workEndDate}
                />
            )}
        </>
    );
}

function DisplayExperience({
    name,
    position,
    responsibility,
    workDate,
    workEndDate,
}) {
    let startDateFormatted = dateFormat(workDate, "mmmm, yyyy");
    let endDateFormatted = dateFormat(workEndDate, "mmmm, yyyy");
    return (
        <>
            <div className="experience-item">
                <div className="company">{name}</div>
                <div className="position">{position}</div>
                <div className="responsibility">{responsibility}</div>
                <div className="dates">
                    {startDateFormatted} – {endDateFormatted}
                </div>
            </div>
        </>
    );
}

export { WorkExperience };
