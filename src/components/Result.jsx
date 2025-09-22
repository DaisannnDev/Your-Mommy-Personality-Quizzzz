import React, { useContext } from "react";
import { UserContext } from "./Usercontext";

export default function Result({ element, artwork }) {
    const { userName } = useContext(UserContext) || {};

    return (
        <div>
            <p>
           <strong>{userName || "Traveler"}</strong>, your element is: <strong>{element || "-"}</strong>
            </p>
            {artwork ? (
                <div className="artwork">
                    <h2>{artwork.title}</h2>
                    <img src={artwork.primaryImage} alt={artwork.title} />
                    <p>{artwork.artistDisplayName}</p>
                    <p>{artwork.objectDate}</p>
                </div>
            ) : (
            <p>No artwork available</p>
            )}
        </div>
    );
}