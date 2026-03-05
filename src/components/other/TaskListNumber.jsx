import React from "react";

const TaskListNumber = ({ data }) => {
  return (
    <div
      id="tasklistnumber"
      className="flex justify-between mt-10 gap-5  screen overflow-auto"
    >
      <div className={`rounded-xl bg-green-400 w-[45%] px-10 py-5`}>
        <h2 className="text-3xl font-semibold">{data.taskNumbers.newTask}</h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>

      <div className={`rounded-xl bg-red-400 w-[45%] px-10 py-5`}>
        <h2 className="text-3xl font-semibold">{data.taskNumbers.active}</h2>
        <h3 className="text-xl font-medium">Active Task</h3>
      </div>

      <div className={`rounded-xl text-black bg-blue-400 w-[45%] px-10 py-5`}>
        <h2 className="text-3xl font-semibold">{data.taskNumbers.completed}</h2>
        <h3 className="text-xl font-medium">Completed Task</h3>
      </div>

      <div className={`rounded-xl bg-yellow-400 w-[45%] px-10 py-5`}>
        <h2 className="text-3xl font-semibold">{data.taskNumbers.failed}</h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
