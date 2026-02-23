import React from "react";

const TaskListNumberCard = (props) => {
  return (
  
      <div className={`rounded-xl ${props.color} ${props.className} w-[45%] px-10 py-5`}>
        <h2 className="text-3xl font-semibold">{props.task}</h2>
        <h3 className="text-xl font-medium">{props.taskTitle}</h3>
      </div>
    
  );
};

export default TaskListNumberCard;
