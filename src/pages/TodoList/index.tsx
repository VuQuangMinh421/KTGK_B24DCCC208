import { Button, Card, Input, List, Modal } from 'antd';
import React, { useEffect, useState } from 'react';

interface Todo {
  id: number;
  title: string;
}

const STORAGE_KEY = 'todoList';

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // Load từ localStorage
  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      setTodos(JSON.parse(data));
    }
  }, []);

  // Lưu vào localStorage
  const saveTodos = (newTodos: Todo[]) => {
    setTodos(newTodos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
  };

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      title: input,
    };

    saveTodos([...todos, newTodo]);
    setInput('');
  };

  const deleteTodo = (id: number) => {
    saveTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = () => {
    if (!editingTodo) return;

    const newTodos = todos.map(todo =>
      todo.id === editingTodo.id ? editingTodo : todo
    );

    saveTodos(newTodos);
    setEditingTodo(null);
  };

  return (
    <Card style={{ maxWidth: 500, margin: 'auto' }} title=" Todo List">
      <Input
        placeholder="Nhập công việc..."
        value={input}
        onChange={e => setInput(e.target.value)}
        onPressEnter={addTodo}
      />

      <Button type="primary" block style={{ marginTop: 8 }} onClick={addTodo}>
        Thêm
      </Button>

      <List
        style={{ marginTop: 16 }}
        bordered
        dataSource={todos}
        renderItem={item => (
          <List.Item
            actions={[
              <a onClick={() => setEditingTodo(item)}>Sửa</a>,
              <a onClick={() => deleteTodo(item.id)}>Xóa</a>,
            ]}
          >
            {item.title}
          </List.Item>
        )}
      />

      <Modal
        title="Chỉnh sửa Todo"
        open={!!editingTodo}
        onOk={updateTodo}
        onCancel={() => setEditingTodo(null)}
      >
        <Input
          value={editingTodo?.title}
          onChange={e =>
            setEditingTodo({ ...editingTodo!, title: e.target.value })
          }
        />
      </Modal>
    </Card>
  );
};

export default TodoList;
