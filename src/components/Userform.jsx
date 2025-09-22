import React from "react";
import { useNavigate } from 'react-router-dom';
import { UserContext } from "./Usercontext";
import { useContext, useState } from "react";

export default function Userform({ onSubmit }) {
    const [inputName, setInputName] = useState("");
    const { setUserName } = useContext(UserContext);
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        console.log('Userform submit', { inputName, hasSetUserName: !!setUserName, hasOnSubmit: !!onSubmit });
        if (typeof setUserName === 'function') {
            setUserName(inputName);
        }
        if (typeof onSubmit === 'function') {
            onSubmit(inputName);
        }
        navigate('/quiz');
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Enter your Fucking Name</label>
            <input
            id="name"
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Enter your Fucking Name"
            required
            />
            <button type="submit">Start Quiz</button>
        </form>
    );
}

