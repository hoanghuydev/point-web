import { useEffect, useState } from 'react';
import { Modal, Pagination, Table, Tooltip } from 'antd';
import { Task, TaskStatus, TaskType } from '@/models';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector.ts';
import Button from '@/components/Button.tsx';
import taskAssignmentService from '@/features/task/taskAssignmentService.ts';
import { statusMap } from '@/components/TaskStatusElements.tsx';
import { taskTypeMap } from '@/components/TaskTypeElements.tsx';
import { toast } from 'react-toastify';

const { Column } = Table;
enum TaskAction{
  TAKE,
  CANCEL,
  SUBMIT

}
const HistoryTaskTable = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [total, setTotal] = useState(1);
  const [loading, setLoading] = useState(false);
  const { me } = useSelector(authStateSelector);
  const [action, setAction] = useState<TaskAction>();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  useEffect(() => {
    if (loading) return;
    setLoading(true);
    // chưa xử lý error
    taskAssignmentService
      .getTookTasks({ limit, page: currentPage })
      .then((value) => {
        setLimit(value.paging.items_per_page);
        setTotal(value.paging.total_items);
        setTasks(value.data);
      })
      .finally(() => setLoading(false));
  }, [currentPage, limit]);

  function handleComplete(id: string) {
    setConfirmLoading(true)
    taskAssignmentService.completeTask(id).then((task) => {
      const newData = tasks.map((t) => (t._id === id ? task : t));
      setTasks(newData);
    })
    .then(() => toast.success("Nộp nhiệm vụ thành công!"))
    .catch(() => toast.error("Nộp nhiệm vụ thất bại!"))
    .finally(() => {
      setConfirmLoading(false)
      setAction(undefined);
      setSelectedTask(null);
    });
  }

  function handleCancel(id: string) {
    setConfirmLoading(true)
    taskAssignmentService.cancelTask(id).then((task) => {
      const newData = tasks.map((t) => (t._id === id ? task : t));
      setTasks(newData);
    })
    .then(() => toast.success("Hủy nhiệm vụ thành công!"))
    .catch(() => toast.error("Hủy nhiệm vụ thất bại!"))
    .finally(() => {
      setConfirmLoading(false)
      setAction(undefined);
      setSelectedTask(null);
    });
  }

  function Action({ task }: { task: Task }) {
    if (task.status == TaskStatus.IN_PROGRESS && task.assignedTo == me?._id) {
      return (
        <>
          <Button
            className="text-[#fff] p-2 text-center min-w-[100px] bg-[#F94242]"
            onClick={() => {
              setAction(TaskAction.CANCEL);
              setSelectedTask(task);
            }}
          >
            Hủy
          </Button>
          <Button
            className="text-[#fff] p-2 text-center min-w-[100px] bg-[#00FC91]"
            onClick={() => {
              setAction(TaskAction.SUBMIT);
              setSelectedTask(task);
            }}
          >
            Hoàn thành
          </Button>
        </>
      );
    }

    return <></>;
  }

  function handleOk(): void {
    switch (action) {
      case TaskAction.CANCEL:
        handleCancel(selectedTask?._id!);
        break;
      case TaskAction.SUBMIT:
        handleComplete(selectedTask?._id!);
        break;
      default:
        break;
    }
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
          ellipsis={{ showTitle: false }}
          title={<TableHeader text="Nhiệm vụ" />}
          render={(text) => (
            <Tooltip placement="topLeft" title={text}>
              <span className="font-bold">{text}</span>
            </Tooltip>
          )}
        />
        <Column<Task>
          className=""
          dataIndex="description"
          title={<TableHeader text="Mô tả" />}
          ellipsis={{ showTitle: false }}
          render={(text) => <span className="font-bold">{text}</span>}
        />
        <Column<Task>
          dataIndex="points"
          title={<TableHeader text="Điểm thưởng" />}
          render={(text) => (
            <div>
              <span className="font-bold">{text}</span>
            </div>
          )}
        />
        <Column<Task>
          dataIndex="type"
          title={<TableHeader text="Loại" />}
          render={(value: TaskType) => taskTypeMap[value]}
        />
        <Column<Task>
          dataIndex="status"
          title={<TableHeader text="Trạng thái" />}
          render={(value: TaskStatus) => statusMap[value]}
        />
        <Column<Task>
          title=""
          render={(_, task) => (
            <div className="flex justify-center gap-5">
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
        onOk={handleOk}
        confirmLoading={confirmLoading}
        onCancel={() => setSelectedTask(null)}
        okText="Xác nhận"
        cancelText="Hủy"
      >
        {
          action === TaskAction.SUBMIT ? (<p>Bạn muốn nộp nhiệm vụ này ?</p>)
          : (
            <p>
              Bạn có chắc chắn muốn hủy nhiệm vụ này?
            </p>
          )
        }
      </Modal>
    </div>
  );
};

function TableHeader({ text }: { text: string | number }) {
  return <span className="font-bold text-[18px]">{text}</span>;
}

export default HistoryTaskTable;
