import React from "react";
import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";
import NewTask from "./NewTask";

const TaskList = ({data}) => {
  return (
    <div
      id="tasklist"
      className="flex gap-5 items-center justify-start overflow-x-auto h-[52%] w-full py-5 mt-10">
        {data.tasks.map((elem,idx)=>{
          if(elem.active){
            return <AcceptTask key={idx}/>
          }
          if(elem.newTask){
            return <NewTask key={idx}/>
          }
           if(elem.completed){
            return <CompleteTask key={idx}/>
          }
           if(elem.failed){
            return <FailedTask key={idx}/>
          }
        })}
    </div>
  );
};

export default TaskList;
