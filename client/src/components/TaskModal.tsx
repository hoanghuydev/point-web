import { Task } from '@/models';
import { Descriptions, Modal } from 'antd';
import React, { FC, useEffect, useState } from 'react';
import TaskTypeTag from './TaskTypeTag';
import TaskStatusTag from './TaskStatusTag';
interface TaskModalProps {
    task?: Task   
    onCancel: () => void;
}

const TaskModal: FC<TaskModalProps> = ({task, onCancel}) => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const isMobile = windowWidth < 768;
  
    useEffect(() => {
      const handleResize = () => {
        setWindowWidth(window.innerWidth);
      };
  
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }, []);
  
    if (!task) return null;
    return (
        <Modal
      open={task !== undefined}
      title="Chi tiết nhiệm vụ"
      onCancel={onCancel}
      footer={null}
      width={isMobile ? '100%' : 800}
      style={
        isMobile ? { top: 0, maxWidth: '100vw', margin: 0, padding: 0 } : {}
      }
      bodyStyle={isMobile ? { padding: '12px' } : {}}
      className={isMobile ? 'mobile-modal' : ''}
    >
       

      <Descriptions
        bordered
        column={isMobile ? 1 : 2}
        size={isMobile ? 'small' : 'default'}
        labelStyle={isMobile ? { padding: '8px' } : {}}
        contentStyle={isMobile ? { padding: '8px' } : {}}
      >
        <Descriptions.Item label="Nhiệm vụ" span={isMobile ? 1 : 2}>
          {task.title}
        </Descriptions.Item>
        <Descriptions.Item label="Mô tả" span={isMobile ? 1 : 2}>
          {task.description || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="Điểm thưởng">
          {task.points}
        </Descriptions.Item>

        <Descriptions.Item label="Loại">
          <TaskTypeTag type={task.type} />
        </Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          <TaskStatusTag status={task.status} />
        </Descriptions.Item>
      </Descriptions>
      </Modal>
    );
};

export default TaskModal;