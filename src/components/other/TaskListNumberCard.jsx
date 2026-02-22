import React from "react";

const TaskListNumberCard = (props) => {
  return (
  
      <div className={`rounded-xl ${props.color} w-[45%] px-10 py-5`}>
        <h2 className="text-3xl font-semibold">0</h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>
    
  );
};

export default TaskListNumberCard;
