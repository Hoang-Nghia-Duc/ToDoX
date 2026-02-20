import Task from "../models/Task.js";


const getAllTasks = async(req, res) => {
  const { filter = 'today' } = req.query; // Lấy giá trị filter từ query parameters
  const now = new Date();
  let startDate;
  switch (filter) {
    case "today": {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // 2025-08-24 00:00
      break;
    }
    case "week": {
      const mondayDate =
        now.getDate() - (now.getDay() - 1) - (now.getDay() === 0 ? 7 : 0);
      startDate = new Date(now.getFullYear(), now.getMonth(), mondayDate);
      break;
    }
    case "month": {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    }
    case "all":
    default: {
      startDate = null;
    }
  }

  const query = startDate ? { createdAt: { $gte: startDate } } : {};


  try {
    const result = await Task.aggregate([
      { $match: query },
      {
        $facet: {
          tasks: [
            { $sort: { createdAt: -1 } }, // Sắp xếp theo createdAt giảm dần
          ],
          activeCount: [
            { $match: { status: 'active' } },
            { $count: 'count' }
          ],
          completeCount: [
            { $match: { status: 'completed' } },
            { $count: 'count' }
          ]
        }
      }
    ])

    const tasks = result[0].tasks;
    const activeCount = result[0].activeCount[0] ? result[0].activeCount[0].count : 0;
    const completeCount = result[0].completeCount[0] ? result[0].completeCount[0].count : 0;

    res.status(200).json({ tasks, activeCount, completeCount });
  } catch (error) {
    console.error('Lỗi khi lấy danh sách task:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
  
};

const createTask = async (request, response) => {
  try {
    const { title } = request.body; 
    const task = new Task({ title });

    const newtask = await task.save();
    response.status(201).json(newtask);
  } catch (error) {
    console.error('Lỗi khi tạo task:', error);
    response.status(500).json({ message: 'Lỗi server' });
  }
};

const updateTask = async (request, response) => {
  try {
    const { id } = request.params; 
    const { title, status, completeAt } = request.body;
    const updatedTask = await Task.findByIdAndUpdate(
      id, 
      { 
        title, 
        status, 
        completeAt 
      }, 
      { new: true }); // sau khi u trả về giá trị sau u

      if(!updatedTask) {
        return response.status(404).json({message: 'nhiệm vụ không tồn tại'})
      }
    
    response.status(200).json(updatedTask);
  } catch (error) {
    console.error('Lỗi khi cập nhật task:', error);
    response.status(500).json({ message: 'Lỗi server' });
  }
};

const deleteTask = async (request, response) => {
  try {    
    const { id } = request.params; 
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return response.status(404).json({ message: 'Task không tồn tại' });
    }

    response.status(200).json(deletedTask);
  } catch (error) {
    console.error('Lỗi khi xóa task:', error);
    return response.status(500).json({ message: 'Lỗi server' });
  }
  
};

export { getAllTasks, createTask, updateTask, deleteTask };
