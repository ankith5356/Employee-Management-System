import React from "react";
import TaskListNumberCard from "./TaskListNumberCard";

const TaskListNumber = (props) => {
  return (
    <div id="tasklistnumber" className="flex justify-between mt-10 gap-5  screen overflow-auto">
      <TaskListNumberCard color="bg-green-400" task='2' taskTitle='New Task'/>
      <TaskListNumberCard color="bg-red-400" task='1' taskTitle='Completed  Task'/>
      <TaskListNumberCard className='text-black' color="bg-blue-400" task='0' taskTitle='Accepted  Task'/>
      <TaskListNumberCard color="bg-yellow-400" task='0' taskTitle='Failed  Task'/>
    </div>
  );
};

export default TaskListNumber;
