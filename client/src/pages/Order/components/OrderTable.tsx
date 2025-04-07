import transactionService from '@/features/transaction/transactionService';
import { RewardType, Transaction, TransactionStatus } from '@/models';
import { Pagination, Table, Tag } from 'antd';
import Column from 'antd/es/table/Column';
import React, { useEffect, useState } from 'react';

const statusMap = {
    [TransactionStatus.PENDING]: <Tag color="warning">Đang sử lý</Tag>,
    [TransactionStatus.SUCCESS]: <Tag color="green">Thành công</Tag>,
    [TransactionStatus.FAILED]: <Tag color="red">Thất bại</Tag>,
  }

const OrderTable: React.FC = () => {

    const [orders, setOrders] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [sort, setSort] = useState<{}>({});
    const [total, setTotal] = useState(0)
    const [limit, setLimit] = useState<number>(10);
    
    useEffect(() => {
        transactionService.getAllTransaction({limit, page: currentPage})
            .then((res) => {
                setOrders(res.data);
                setTotalPages(res.paging.total_items);
            
            })
            .finally(() => {
                setLoading(false);
            });
    }, [currentPage, limit]);
    return (
        <div className="w-[100%] overflow-x-auto min-w-[800px]">
        <Table<Transaction>
          
          loading={loading}
          dataSource={orders}
          bordered={true}
          pagination={false}
        >
          <Column<Transaction>
            dataIndex="reward"
            title={<TableHeader text="Quà" />}
            render={(text, record) => (
              <div>
                <span className="font-bold">{record.reward?.name}</span>
              </div>
            )}
          />
          <Column<Transaction>
            className=""
            dataIndex="status"
            title={<TableHeader text="Trạng thái" />}
            render={(text, record) => (
              <div>
                {statusMap[record.status]}
              </div>
            )}
          />
          <Column<Transaction>
            dataIndex="points"
            title={<TableHeader text="Điểm Đổi" />}
            render={(text) => (
              <div>
                <span className="font-bold">{text}</span>
              </div>
            )}
          />
          <Column<Transaction>
            dataIndex="type"
            title={<TableHeader text="Mã" />}
            render={(text, record) => (
              <div>
                <span className="font-bold">{record.code}</span>
              </div>
            )}
          />


        </Table>
        <div
          className="py-5 bg-[#F0F2FE] w-[100%]"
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
      </div>
    );
};

function TableHeader({ text }: { text: string | number }) {
    return <span className="font-bold text-[18px]">{text}</span>;
  }

export default OrderTable;