import React, { useState } from 'react';
import { Collapse } from 'antd';
import { IoIosArrowDown } from 'react-icons/io';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/utils/constant';

const { Panel } = Collapse;

interface FAQItem {
  key: string;
  question: string;
  answer: string;
}

const CommonQuestions: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string | string[]>([]);

  const faqItems: FAQItem[] = [
    {
      key: '1',
      question: 'Vì sao tôi nên tham gia vào website?',
      answer: '',
    },
    {
      key: '2',
      question: 'Tôi có nên giới thiệu bạn bè không?',
      answer: '',
    },
    {
      key: '3',
      question: 'Website này là gì?',
      answer: '',
    },
    {
      key: '4',
      question: 'Làm sao website này kiếm ra tiền?',
      answer: '',
    },
  ];

  const onChange = (key: string | string[]) => {
    setActiveKey(key);
  };

  return (
    <div className="bg-[#F0F2FE] grid place-items-center p-6 md:p-10">
      <div className="md:container px-4 md:px-0 flex flex-col lg:flex-row lg:gap-6">
        <h2 className="text-[#291D4C] lg:flex-1 text-2xl md:text-[39px] font-semibold mb-6">
          Những câu hỏi thường gặp
        </h2>
        <Collapse
          expandIcon={({ isActive }) => (
            <IoIosArrowDown
              className={`text-[#291D4C] text-lg transition-transform ${
                isActive ? 'rotate-180' : 'rotate-0'
              }`}
            />
          )}
          onChange={onChange}
          bordered={false}
          activeKey={activeKey}
          className="bg-[#F0F2FE] lg:flex-3"
        >
          {faqItems.map((item) => (
            <Panel
              key={item.key}
              header={
                <Link to={ROUTES.SUPPORT}  className="text-[#291D4C] text-base md:text-lg bg-[#F0F2FE] font-medium">
                  <p style={{color:'#291D4C'}}>{item.question}</p>
                </Link>
              }
              className="bg-[#F0F2FE]"
            >
              <p className="text-[#291D4C] bg-[#F0F2FE] text-sm md:text-base">
                {item.answer}
              </p>
            </Panel>
          ))}
        </Collapse>
      </div>
    </div>
  );
};

export default CommonQuestions;
