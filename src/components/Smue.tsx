
import { useState } from "react";

interface TaskItemProps {
  title: string;
  priority?: string;
}

export function TaskItem({
  title,
  priority = "Normal"
}: TaskItemProps) {
  const [isDone, setIsDone] = useState<boolean>(false);

  const handleToggle = () => {
    setIsDone(!isDone);
  };

  return (
    <div>
      <h3>{title}</h3>
      <p>Priority: {priority}</p>

      <button onClick={handleToggle}>
        {isDone ? "Undo" : "Complete"}
      </button>
    </div>
  );
}
