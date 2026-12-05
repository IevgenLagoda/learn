type Person = {
  name: string;
};

// get person from server.
// Check if person has been fetched before, if so return the cached person, otherwise fetch from server.
let cachedPerson: Person | null = null;

export function getPerson(): Promise<Person> {
  if (cachedPerson) {
    return Promise.resolve(cachedPerson);
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      cachedPerson = { name: "John" };
      resolve(cachedPerson);
    }, 1000);
  });
}
