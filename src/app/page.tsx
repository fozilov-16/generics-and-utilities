"use client";

import { useState } from "react";
import { Button, Input, Modal, Table, Space, Switch } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  useGetTodoQuery,
  useDeleteTodoMutation,
  useAddTodoMutation,
  useEditTodoMutation,
  ITodo,
} from "../api/api";

export default function Page() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editValue, setEditValue] = useState("");
  const [addValue, setAddValue] = useState("");

  const { data = [], isLoading, isError } = useGetTodoQuery();
  const [deleteTodo, { isLoading: deleteLoading }] = useDeleteTodoMutation();
  const [addTodo, { isLoading: addLoading }] = useAddTodoMutation();
  const [editTodo, { isLoading: editLoading }] = useEditTodoMutation();

  if (isError) return <p className="p-10 text-center">Error...</p>;

  const handleAdd = async () => {
    if (!addValue.trim()) return;
    await addTodo({ name: addValue, status: false }).unwrap();
    setAddValue("");
  };

  const handleEdit = async () => {
    if (!activeId) return;

    await editTodo({
      id: activeId,
      body: {
        name: editValue,
      },
    }).unwrap();

    setIsModalOpen(false);
    setActiveId(null);
  };

  const columns: ColumnsType<ITodo> = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (value) => <Switch checked={value} disabled />,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            onClick={() => {
              setActiveId(record.id);
              setEditValue(record.name);
              setIsModalOpen(true);
            }}
            loading={editLoading && activeId === record.id}
          >
            Edit
          </Button>
          <Button
            danger
            loading={deleteLoading && activeId === record.id}
            onClick={() => {
              setActiveId(record.id);
              deleteTodo(record.id);
            }}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="mx-auto mt-10 max-w-4xl space-y-6 p-4">
      <div className="flex gap-2">
        <Input
          placeholder="Enter name"
          value={addValue}
          onChange={(e) => setAddValue(e.target.value)}
        />
        <Button type="primary" onClick={handleAdd} loading={addLoading}>
          Add
        </Button>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={isLoading}
        pagination={false}
      />

      <Modal
        title="Edit todo"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleEdit}
        okText="Save"
      >
        <Input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
        />
      </Modal>
    </div>
  );
}
