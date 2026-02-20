import React from 'react'
import TaskEmptyState from './TaskEmptyState';
import TaskCard from './TaskCard';

const TaskList = ({filteredtasks, filter, handleTaskChange}) => {
  // const filteredtasks = [
  //   {
  //     _id: '1',
  //     title: 'Task 1',
  //     status: 'active',
  //     completeAt: null,
  //     createAt: new Date(),
  //   },
  //   {
  //     _id: '2',
  //     title: 'Task 2',
  //     status: 'completed',
  //     completeAt: new Date(),
  //     createAt: new Date(),
  //   },
  // ]

  if (!filteredtasks || filteredtasks.length === 0) {
    return (
      <TaskEmptyState filter={filter} />
    )
  }

  return (
    <div className='space-y-3'>
      {filteredtasks.map((task, index) => (
        <TaskCard
          key={task._id ?? index}
          task={task}
          index={index}
          handleTaskChange={handleTaskChange}
        />
      ))}
    </div>
  )
}

export default TaskList