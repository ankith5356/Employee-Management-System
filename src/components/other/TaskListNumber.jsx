import React from "react";
import TaskListNumberCard from "./TaskListNumberCard";

const TaskListNumber = (props) => {
  return (
    <div className="flex justify-between mt-10 gap-5  screen">
      <TaskListNumberCard color="bg-green-400" />
      <TaskListNumberCard color="bg-red-400" />
      <TaskListNumberCard color="bg-blue-400" />
      <TaskListNumberCard color="bg-yellow-400" />
    </div>
  );
};

export default TaskListNumber;
