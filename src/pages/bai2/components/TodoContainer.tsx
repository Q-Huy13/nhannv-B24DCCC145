import { useEffect, useState } from 'react';
import { message } from 'antd';
import TodoForm from './TodoForm';
import TodoList from './TodoList';

/**
 * Component cha:
 * - Quản lý state Todo
 * - Đồng bộ localStorage
 */
const STORAGE_KEY = 'todo_list_bai2';

const TodoContainer = () => {
  const [todos, setTodos] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Load dữ liệu từ localStorage khi mở trang
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setTodos(JSON.parse(raw));
  }, []);

  // Tự động lưu khi todos thay đổi
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Thêm hoặc cập nhật todo
  const handleSave = (value: string) => {
    if (!value.trim()) {
      message.warning('Nội dung không được để trống');
      return;
    }

    if (editingIndex !== null) {
      const newList = [...todos];
      newList[editingIndex] = value;
      setTodos(newList);
      setEditingIndex(null);
      message.success('Đã cập nhật công việc');
    } else {
      setTodos([...todos, value]);
      message.success('Đã thêm công việc mới');
    }
  };

  // Xóa todo
  const handleDelete = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
    message.info('Đã xóa công việc');
  };

  return (
    <>
      <TodoForm
        onSave={handleSave}
        editValue={editingIndex !== null ? todos[editingIndex] : ''}
        onCancel={() => setEditingIndex(null)}
      />

      <TodoList
        todos={todos}
        onEdit={setEditingIndex}
        onDelete={handleDelete}
      />
    </>
  );
};

export default TodoContainer;
