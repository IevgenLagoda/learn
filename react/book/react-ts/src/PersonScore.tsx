import {useEffect, useState, useReducer} from "react";
import {getPerson} from "./getPerson";

export function  PersonScore() {
    const [name, setName] = useState<string | null>(null);
    const [score, setScore] = useReducer(
        (state, action) => {
            switch (action.type) {
                case "ADD":
                    return state + 1;
                case "SUBTRACT":
                    return state > 0 ? state - 1 : 0;
                case "RESET":
                    return 0;
                default:
                    return state;
            }
        },
        0
    );
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        async function fetchPerson() {
            const person = await getPerson();
            setLoading(false);
            setName(person.name);
        };
        fetchPerson();
    }, []);
    
    if (loading) {
        return <div>Loading...</div>;
    }
    return (
        <div>
            <h3>{name}, {score}</h3>
            <button onClick={() => setScore({type: "ADD"})}>Add</button>
            <button onClick={() => setScore({type: "SUBTRACT"})}>Subtract</button>
            <button onClick={() => setScore({type: "RESET"})}>Reset</button>
        </div>
    );
};