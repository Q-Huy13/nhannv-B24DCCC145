import { Card } from 'antd';
import TodoContainer from './components/TodoContainer';

const Bai2 = () => {
  return (
    <Card
      title="Bài 2 – Todo List"
      style={{ maxWidth: 600, margin: '0 auto' }}
    >
      <TodoContainer />
    </Card>
  );
};

export default Bai2;
