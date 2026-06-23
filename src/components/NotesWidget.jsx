import { useEffect, useState } from "react";
import useStore from "../store/useStore";

function NotesWidget() {
    const notes = useStore((state) => state.notes);
    const setNotes = useStore((state) => state.setNotes);

    const [text, setText] = useState(notes);

    useEffect(() => {
        setNotes(text);
    }, [text]);

    return (
        <div className="bg-yellow-300 rounded-xl p-4 min-h-[250px]">
            <h2 className="font-bold text-xl mb-3">
                All Notes
            </h2>

            <textarea
                value={text}
                onChange={(e) =>
                    setText(e.target.value)
                }
                placeholder="Write your notes..."
                className="w-full h-[180px] bg-transparent outline-none resize-none"
            />
            <button
                onClick={() => setText("")}
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
            >
                Clear Notes
            </button>
        </div>
    );
}

export default NotesWidget;