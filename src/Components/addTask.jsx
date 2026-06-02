import { useState } from "react";

function AddTask() {
    const [task, setTask] = useState([]);
    const [text, setText] = useState("");

    const saveTask = () => {
        if (text.trim() === "") return;

        setTask([...task, text]);

        setText("");
    }

    return (
        <>
            <div>
                <input
                    type="text"
                    placeholder="Type your task here."
                    value={text}
                    onChange={e => setText(e.target.value)}
                />
                <button onClick={saveTask}>Add Task</button>
            </div>

            <ul>
                {task.map(t => (
                    <li>{t}</li>
                ))}
            </ul>
        </>
    )
}

export default AddTask;