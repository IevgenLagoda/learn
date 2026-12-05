import {useEffect, useState} from "react";
import {getPerson} from "./getPerson";

export function  PersonScore() {
    const [name, setName] = useState<string | null>(null);
    const [score, setScore] = useState(0);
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
            <button onClick={() => setScore(score + 1)}>Add</button>
            <button onClick={() => setScore(score - 1)}>Subtract</button>
            <button onClick={() => setScore(0)}>Reset</button>
        </div>
    );
};