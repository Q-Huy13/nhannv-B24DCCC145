import { useEffect, useState } from 'react';
import { Button, Input, Space } from 'antd';

interface Props {
  onSave: (value: string) => void;
  editValue: string;
  onCancel: () => void;
}

/**
 * Form nhập / chỉnh sửa Todo
 */
const TodoForm: React.FC<Props> = ({ onSave, editValue, onCancel }) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue(editValue);
  }, [editValue]);

  return (
    <Space style={{ width: '100%', marginBottom: 16 }}>
      <Input
        placeholder="Nhập công việc cần làm..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onPressEnter={() => {
          onSave(value);
          setValue('');
        }}
      />

      <Button
        type="primary"
        onClick={() => {
          onSave(value);
          setValue('');
        }}
      >
        {editValue ? 'Cập nhật' : 'Thêm'}
      </Button>

      {editValue && (
        <Button onClick={onCancel}>Hủy</Button>
      )}
    </Space>
  );
};

export default TodoForm;
