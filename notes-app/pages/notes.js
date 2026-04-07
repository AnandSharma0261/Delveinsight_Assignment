import {useState} from "react";

export default function Notes({notes}) {
    const [allNotes, setAllNotes] = useState(notes);
    const addNote = () => {
        const newNote = "New Note " + (allNotes.length + 1);
        setAllNotes([...allNotes, newNote]);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <h1 className="text-2xl font-bold mb-4">Notes</h1>
            <button onClick={addNote} className="px-4 py-2 mb-4 bg-blue-600 text-white rounded">Add Note</button>
            {allNotes.map((note, index) => (
                <div key={index} className="mb-2">
                    {note}
                </div>
            ))}
        </div>
    );
}

export async function getServerSideProps(context) {
    const {req} = context;
    const isAuth = true;
    if (!isAuth) {
        return {
            redirect: {
                destination: "/login",
                permanent: false,
            },
        };
    }

    const notes = ["Note 1", "Note 2", "Note 3"];

    return {
        props: {
            notes,
        },
    };
}
