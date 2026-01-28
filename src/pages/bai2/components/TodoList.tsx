import { Button, List, Space, Tag } from 'antd';

interface Props {
  todos: string[];
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
}

/**
 * Hiển thị danh sách Todo
 */
const TodoList: React.FC<Props> = ({ todos, onEdit, onDelete }) => {
  if (todos.length === 0) {
    return <Tag color="default">Chưa có công việc nào</Tag>;
  }

  return (
    <List
      bordered
      dataSource={todos}
      renderItem={(item, index) => (
        <List.Item
          actions={[
            <Space>
              <Button size="small" onClick={() => onEdit(index)}>
                Sửa
              </Button>
              <Button danger size="small" onClick={() => onDelete(index)}>
                Xóa
              </Button>
            </Space>,
          ]}
        >
          <span>
            <b>{index + 1}.</b> {item}
          </span>
        </List.Item>
      )}
    />
  );
};

export default TodoList;
