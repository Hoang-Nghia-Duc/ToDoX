import AddTask from '@/components/AddTask'
import DateTimeFilter from '@/components/DateTimeFilter'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import StatsAndFilters from '@/components/StatsAndFilters'
import TaskList from '@/components/TaskList'
import TaskListPagination from '@/components/TaskListPagination'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import axios from 'axios'
import api from '@/lib/axios'
import { visivleTaskLimit } from '@/lib/data'

const HomePage = () => {
  const [taskBuffer, setTaskBuffer] = useState([]);
  const [activeTaskCount, setActiveTaskCount] = useState(0);
  const [completeTaskCount, setCompleteTaskCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [dateQuery, setDateQuery] = useState("today");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTasks();
  }, [dateQuery]);

  const fetchTasks = async () => {
    // try {
    //   const res = await fetch('http://localhost:5001/api/tasks');
    //   const data = await res.json();
    //   setTaskBuffer(data);
    //   console.log('Fetched tasks:', data);
    // } catch (error) {
    //   console.error('Lỗi khi tải danh sách công việc:', error);
    //   toast.error('Lỗi khi tải danh sách công việc.');
    // }
    try {
      const res = await api.get(`/tasks/?filter=${dateQuery}`);
      const data = res.data.tasks;
      const activeCount = res.data.activeCount;
      const completeCount = res.data.completeCount;
      setTaskBuffer(data);
      setActiveTaskCount(activeCount);
      setCompleteTaskCount(completeCount);
      // console.log('Fetched tasks:', res.data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách công việc:', error);
      toast.error('Lỗi khi tải danh sách công việc.');
    }
  }

  const handleTaskChange = () => {
    fetchTasks();
  }

  //biến
  const filteredTasks = taskBuffer.filter(task => {
    switch (filter) {
      case "active":
        return task.status === "active";
      case "completed":
        return task.status === "completed";
      default:
        return true;
    }
  })

  const visibleTasks = filteredTasks.slice((page - 1) * visivleTaskLimit, page * visivleTaskLimit);

  const totalPages = Math.ceil(filteredTasks.length / visivleTaskLimit);

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(prev => prev + 1);
    } 
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    } 
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };



  return (
    <div className="min-h-screen w-full bg-white relative">
      {/* Pastel Wave */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(120deg, #d5c5ff 0%, #a7f3d0 50%, #f0f0f0 100%)"
        }}
      />
      <div className='container relative z-10 pt-8 mx-auto'>
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
          {/* đầu trang */}
          <Header />
          {/* Tạo task */}
          <AddTask handleNewTaskAdded={handleTaskChange} />
          {/* Thống kê và bộ lọc */}
          <StatsAndFilters activeTasksCount={activeTaskCount} completedTasksCount={completeTaskCount} filter={filter} setFilter={setFilter} />
          {/* Danh sách task */}
          <TaskList filteredtasks={visibleTasks} filter={filter} handleTaskChange={handleTaskChange}/>
          {/* phân trang và lọc theo date */}
          <div className='flex flex-col items-center justify-between gap-6 sm:flex-row'>
            <TaskListPagination handlePrevPage={handlePrevPage} handleNextPage={handleNextPage} page={page} totalPages={totalPages} onPageChange={handlePageChange} />
            <DateTimeFilter dateQuery={dateQuery} setDateQuery={setDateQuery} />
          </div>

          {/* chân trang */}
          <Footer activeTasksCount={activeTaskCount} completedTasksCount={completeTaskCount} />
        </div>
      </div>
    </div>

  )
}

export default HomePage