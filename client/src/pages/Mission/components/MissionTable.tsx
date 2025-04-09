import { useEffect, useState } from 'react';
import { Modal, Pagination, Table, Tooltip } from 'antd';
import { Task, TaskStatus, TaskType } from '@/models';
import taskService from '@features/task/taskService.ts';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector.ts';
import Button from '@/components/Button.tsx';
import taskAssignmentService from '@features/task/taskAssignmentService.ts';
import { taskTypeMap } from '@/components/TaskTypeElements.tsx';
import { ROUTES } from '@/utils/constant';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import TaskModal from '@/components/TaskModal';
const { Column } = Table;
import {
  EyeOutlined,
} from '@ant-design/icons';

const MissionTable = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [total, setTotal] = useState(1);
  const [loading, setLoading] = useState(false);
  const { me } = useSelector(authStateSelector);
  const navigate = useNavigate();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [preview, setPreview] = useState<Task | null>(null);

  const [confirmLoading, setConfirmLoading] = useState(false);

  useEffect(() => {
    if (loading) return;
    setLoading(true);
    // chưa xử lý error
    taskService
      .findTasks(limit, currentPage, false)
      .then((value) => {
        console.log(value);
        setLimit(value.data.paging.items_per_page);
        setTotal(value.data.paging.total_items);
        setTasks(value.data.data);
      })
      .finally(() => setLoading(false));
  }, [currentPage, limit]);

  function handleTakeTask() {
    setConfirmLoading(true);
    taskAssignmentService
      .takeTask(selectedTask._id)
      .then((task) => {
        const newData = tasks.map((t) =>
          t._id === selectedTask._id ? task : t
        );
        setTasks(newData);
        navigate(ROUTES.HISTORY);
      })
      .then(() => {
        toast.success('Nhận nhiệm vụ thành công');
      })
      .catch((err) => {
        toast.error('Không thể nhận nhiệm vụ');
      })
      .finally(() => setConfirmLoading(false));
  }

  function Action({ task }: { task: Task }) {
    if (task.status == TaskStatus.PENDING)
      return (
        <Button
          className="text-[#291D4C] p-2 text-center min-w-[100px] bg-[#D9D8FF]"
          onClick={(e) => {
            e.preventDefault();
            setSelectedTask(task)     
          }}
        >
          Nhận
        </Button>
      );
    if (task.status == TaskStatus.IN_PROGRESS && task.assignedTo == me?._id) {
      return (
        <>
          <Button className="text-[#fff] p-2 text-center min-w-[100px] bg-[#F94242]">
            Hủy
          </Button>
          <Button className="text-[#fff] p-2 text-center min-w-[100px] bg-[#00FC91]">
            Hoàn thành
          </Button>
        </>
      );
    }

    return <></>;
  }

  function handleCancel(): void {
    setSelectedTask(null);
  }

  return (
    <div className="w-[100%] overflow-x-auto min-w-[640px]">
      <Table<Task>
        loading={loading}
        dataSource={tasks}
        bordered={true}
        pagination={false}

      >
        <Column<Task>
          dataIndex="title"
          title={<TableHeader text="Nhiệm vụ" />}
          ellipsis={{ showTitle: true }}
          render={(text) => (
            <Tooltip placement="topLeft" title={text}>
              <span className="font-bold">{text}</span>
            </Tooltip>
          )}
        />

        <Column<Task>
          ellipsis={{ showTitle: true }}
          dataIndex="description"
          title={<TableHeader text="Mô tả" />}
          render={(text) => (
            <Tooltip placement="topLeft" title={text}>
              <span className="font-bold">{text}</span>
            </Tooltip>
          )}
        />
        <Column<Task>
          dataIndex="points"
          title={<TableHeader text="Điểm thưởng" />}
          render={(text) => <span className="font-bold">{text}</span>}
        />
        <Column<Task>
          dataIndex="type"
          title={<TableHeader text="Loại" />}
          render={(value: TaskType) => taskTypeMap[value]}
        />
        <Column<Task>
          title=""
          render={(_, task) => (
            <div className="flex justify-center gap-5">
              <Button
              onClick={() => setPreview(task)}
                className="text-[#291D4C] p-2 px-4 text-center bg-[#D9D8FF]">
                <EyeOutlined />
              </Button>
              <Action task={task} />
            </div>
          )}
        />
      </Table>
      <div
        className="py-5 bg-[#F0F2FE]"
        style={{
          borderWidth: '1px',
          borderColor: '#D9D8FF',
          borderTop: 0,
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
        }}
      >
        <Pagination
          disabled={loading}
          current={currentPage}
          total={total}
          align="center"
          pageSize={limit}
          onChange={(page) => setCurrentPage(page)}
        />
      </div>
      <Modal
        title={`Xác nhận`}
        open={selectedTask !== null}
        onOk={() => handleTakeTask()}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
      >
        <p>
          Bạn có muốn nhận nhiệm vụ{' '}
          <span className="font-bold">{selectedTask?.title}</span> không?
        </p>
      </Modal>
      <TaskModal onCancel={() => setPreview(null)} task={preview}/>
    </div>
  );
};

function TableHeader({ text }: { text: string | number }) {
  return <span className="font-bold text-[18px]">{text}</span>;
}

export default MissionTable;
