const Persons = ({personsToShow, deletePerson}) => {    
    console.log('personsToShow is:', personsToShow, 'Type:', typeof personsToShow, Array.isArray(personsToShow));
    return (
        <>
            {personsToShow.map(person => <li key={person.name}>{person.name} {person.number} <button onClick={() => deletePerson(person)}>delete</button></li>)}
        </>
    )
}

export default Persons