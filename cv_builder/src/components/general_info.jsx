import { useState } from "react";
import validator from "validator";

// import { createPortal } from "react-dom";

function CheckName({ firstName, setFirstName, lastName, setLastName, isEdit }) {
    function handleFirstName(e) {
        setFirstName(e.target.value);
    }

    function handleLastName(e) {
        setLastName(e.target.value);
    }

    return (
        <>
            <input
                className="first-name-input"
                value={firstName}
                onChange={handleFirstName}
                disabled={!isEdit}
                placeholder="First Name"
                required
            />

            <input
                className="last-name-input"
                value={lastName}
                onChange={handleLastName}
                disabled={!isEdit}
                placeholder="Last Name"
                required
            />
        </>
    );
}

function CheckEmail({ email, handleOnChange, isEdit }) {
    const [error, setError] = useState("");
    // const [email, setEmail] = useState("");

    const handleEmail = (e) => {
        let mail = e.target.value;
        handleOnChange(mail);
        if (error === "") {
            setError("");
        }
        if (!validator.isEmail(mail)) {
            setError("Enter a valid email address");
        } else if (!mail.endsWith("@gmail.com")) {
            setError(`Your mail ${mail} has to end with @gmail.com`);
        } else {
            setError("");
        }
    };

    return (
        <>
            <input
                className="email-input"
                disabled={!isEdit}
                type="email"
                value={email}
                onChange={handleEmail}
                placeholder="email"
                required
            />

            {error && <p style={{ color: "red" }}>{error}</p>}
        </>
    );
}

function CheckPhNumber({ phnumber, handleOnChange, isEdit }) {
    const [error, setError] = useState("");

    const handlePhNumber = (e) => {
        let num = e.target.value;
        handleOnChange(num);
        if (!validator.isMobilePhone(num, "any")) {
            console.log(typeof num);
            setError("it must be a valid phone number");
        } else {
            setError("");
        }
    };

    return (
        <>
            <input
                className="phone-input"
                disabled={!isEdit}
                type="tel"
                value={phnumber}
                onChange={handlePhNumber}
                placeholder="Phone No."
                required
            />
            {error && <p style={{ color: "red" }}>{error}</p>}
        </>
    );
}

function GeneralInfo({ isEdit }) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phnumber, setPhNumber] = useState("");
    const [email, setEmail] = useState("");

    return (
        <>
            {isEdit ? (
                <>
                    <h2>Contact Details</h2>

                    <h1 className="name-inputs">
                        <CheckName
                            firstName={firstName}
                            setFirstName={setFirstName}
                            lastName={lastName}
                            setLastName={setLastName}
                            isEdit={isEdit}
                        />
                    </h1>

                    <div className="contact-inputs">
                        <span>
                            <CheckPhNumber
                                phnumber={phnumber}
                                handleOnChange={setPhNumber}
                                isEdit={isEdit}
                            />
                        </span>
                        <span className="separator"> • </span>
                        <span>
                            <CheckEmail
                                email={email}
                                handleOnChange={setEmail}
                                isEdit={isEdit}
                            />
                        </span>
                    </div>
                </>
            ) : (
                <DisplayTopCV
                    firstName={firstName}
                    lastName={lastName}
                    email={email}
                    phoneNumber={phnumber}
                />
            )}
        </>
    );
}

function DisplayTopCV({ firstName, lastName, email, phoneNumber }) {
    return (
        <div className="top-con">
            <h1 className="name">
                <span className="first-name">{firstName}</span>{" "}
                <span className="last-name">{lastName}</span>
            </h1>
            <div className="contact">
                <span>{email}</span>
                {" • "}
                <span>{phoneNumber} </span>
            </div>
        </div>
    );
}

export { GeneralInfo };
