import React, { useState } from 'react'
import TaskEmptyState from './TaskEmptyState';
import { Card } from './ui/card';
import { Calendar, CheckCircle2, Circle, Square, SquarePen, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Input } from './ui/input';
import api from '@/lib/axios';
import { toast } from 'sonner';

const TaskCard = ({ task, index, handleTaskChange }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(task.title || '');

    const deleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);
            toast.success('Nhiệm vụ đã được xóa thành công!');
            handleTaskChange();
        } catch (error) {
            console.error('Lỗi khi xóa nhiệm vụ:', error);
            toast.error('Lỗi khi xóa nhiệm vụ.');
        }
    }

    const updateTask = async () => {
        if (editedTitle.trim()) {
            try {
                setIsEditing(false);
                await api.put(`/tasks/${task._id}`, { title: editedTitle });
                toast.success('Nhiệm vụ đã được cập nhật thành công!');
                handleTaskChange();

            } catch (error) {
                console.error('Lỗi khi cập nhật nhiệm vụ:', error);
                toast.error('Lỗi khi cập nhật nhiệm vụ.');
            }
        } else {
            toast.error('Tiêu đề nhiệm vụ không được để trống.');
        }
    }

    const toggleTaskStatus = async () => {
        try {
            if (task.status === "active") {
                await api.put(`/tasks/${task._id}`, {
                    status: "completed",
                    completeAt: new Date().toISOString(),
                });
                toast.success(`Nhiệm vụ "${task.title}" đã được đánh dấu hoàn thành!`);
            } else {
                await api.put(`/tasks/${task._id}`, {
                    status: "active",
                    completeAt: null,
                });
                toast.success(`Nhiệm vụ "${task.title}" đã được đánh dấu hoạt động!`);
            }
            handleTaskChange();
        } catch (error) {
            console.error('Lỗi khi cập nhật trạng thái nhiệm vụ:', error);
            toast.error('Lỗi khi cập nhật trạng thái nhiệm vụ.');
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            updateTask()
        }
    }


    return (
        <Card className={cn(
            "p-4 border-0 bg-gradient-card shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
            task.status === "completed" ? "opacity-70" : "",
        )}
            style={{ animationDelay: `${index * 100}ms` }}
        >

            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                        'flex-shrink-0 size-8 rounded-full transition-all duration-200',
                        task.status === "completed"
                            ? "text-success hover:text-success/80"
                            : "text-muted-foreground hover:text-primary"

                    )}
                    onClick={toggleTaskStatus}
                >
                    {task.status === "completed" ? (
                        <CheckCircle2 className='size-5' />
                    ) : (
                        <Circle className='size-5' />
                    )
                    }
                </Button>

                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <Input
                            placeholder="Chỉnh sửa nhiệm vụ..."
                            className='flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20'
                            type='text'
                            value={editedTitle}
                            onChange={(e) => setEditedTitle(e.target.value)}
                            onKeyPress={handleKeyPress}
                            onBlur={() => {
                                setIsEditing(false)
                                setEditedTitle(task.title || '')
                            }}
                        />
                    ) : (
                        <p className={cn(
                            "text-base transition-all duration-200",
                            task.status === "completed"
                                ? "line-through text-muted-foreground"
                                : "text-foreground"
                        )}>
                            {task.title}
                        </p>
                    )}

                    {/* Ngày tạo và ngày hoàn thành */}
                    <div className="flex items-center gap-2 mt-1">
                        <Calendar className='size-3 text-muted-foreground' />
                        <span className='text-xs text-muted-foreground'>
                            {new Date(task.createdAt).toLocaleString("vi-VN")}
                        </span>
                        {task.completeAt && (
                            <>
                                <span className='text-xs text-muted-foreground'> - </span>
                                <Calendar className='size-3 text-success' />
                                <span className='text-xs text-success'>
                                    {new Date(task.completeAt).toLocaleString("vi-VN")}
                                </span>
                            </>
                        )}
                    </div>
                </div>



                {/* NÚT CHỈNH VÀ XÓA */}
                <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
                    {/* edit */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className='flex-shrink-0 size-8 text-muted-foreground hover:text-info'
                        onClick={() => {
                            setIsEditing(true)
                            setEditedTitle(task.title || '')
                        }}
                    >
                        <SquarePen className='size-4' />
                    </Button>

                    {/* xóa */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className='flex-shrink-0 size-8 text-muted-foreground hover:text-destructive'
                        onClick={() => deleteTask(task._id)}
                    >
                        <Trash2 className='size-4' />
                    </Button>
                </div>
            </div>

        </Card>
    )
}
export default TaskCard