import {useEffect} from "react";
import {getPerson} from "./getPerson";

export function  PersonScore() {
    useEffect(() => {
        async function fetchPerson() {
            const person = await getPerson();
            console.log('PersonScore component mounted with person:', person);
        };
        fetchPerson();
    }, []);
    return null;
};