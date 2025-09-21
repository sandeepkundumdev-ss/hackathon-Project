import React, { useState, useEffect } from 'react';
import { List, Button, Input, Modal, Form, message } from 'antd';
import { PlusOutlined, UserOutlined } from '@ant-design/icons';
import { candidateAPI } from '../../services/api';

const CandidateList = ({ onSelectCandidate }) => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await candidateAPI.getAll();
      setCandidates(response.data);
    } catch (error) {
      message.error('Failed to fetch candidates');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCandidate = async (values) => {
    try {
      const response = await candidateAPI.create(values);
      setCandidates(prev => [...prev, response.data]);
      setModalVisible(false);
      form.resetFields();
      message.success('Candidate created successfully');
    } catch (error) {
      message.error('Failed to create candidate');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Candidates</h3>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => setModalVisible(true)}
        >
          Add Candidate
        </Button>
      </div>

      <List
        loading={loading}
        dataSource={candidates}
        renderItem={candidate => (
          <List.Item 
            className="cursor-pointer hover:bg-gray-50 p-3 rounded"
            onClick={() => onSelectCandidate(candidate)}
          >
            <List.Item.Meta
              avatar={<UserOutlined className="text-2xl" />}
              title={candidate.name}
              description={candidate.email}
            />
          </List.Item>
        )}
      />

      <Modal
        title="Add New Candidate"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateCandidate}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please enter candidate name' }]}
          >
            <Input placeholder="Candidate Name" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter candidate email' },
              { type: 'email', message: 'Please enter a valid email' }
            ]}
          >
            <Input placeholder="Candidate Email" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">
              Create Candidate
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CandidateList;