import React, { use, useEffect, useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import api from '@/lib/axios'

const AddTask = ({handleNewTaskAdded}) => {
  const [newtaskTitle, setNewTaskTitle] = useState('')

  const addTask = async () => {
    if (newtaskTitle.trim()) {
      try {
        await api.post('/tasks', { title: newtaskTitle })
        toast.success('Nhiệm vụ đã được thêm thành công!')
        handleNewTaskAdded('')
      } catch (error) {
        console.error('Lỗi khi thêm nhiệm vụ:', error)
        toast.error('Lỗi khi thêm nhiệm vụ.')
      }

      setNewTaskTitle('')
    }
    else {
      toast.error('Vui lòng nhập tiêu đề nhiệm vụ.')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }


  return (
    <Card className='p-6 border-0 bg-gradient-card shadow-custom-lg'>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="text"
          placeholder="Nhập nhiệm vụ mới..."
          className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
          value={newtaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyPress={handleKeyPress}

        >
        </Input >

        <Button
          variant="gradient"
          size="xl"
          className='px-6'
          onClick={addTask}
          disabled={!newtaskTitle.trim()}
        >
          <Plus className='size-5' />
          Thêm
        </Button>
      </div>
    </Card>
  )
}

export default AddTask