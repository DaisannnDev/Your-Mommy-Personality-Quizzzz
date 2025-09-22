import React from "react";

export default function Question({ question, options, onAnswerSelected }) {
    return (
        <div>
            <h2>{question}</h2>
            <ul>
                {options.map((option) => (
                    <li key={option}>
                        <button type="button" onClick={() => onAnswerSelected(option)}>{option}</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}