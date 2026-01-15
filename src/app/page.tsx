"use client";

import { useState } from "react";
import { Button, Input, Modal } from "antd";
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

  const { data, isLoading, isError } = useGetTodoQuery();
  const [deleteTodo, { isLoading: deleteLoading }] = useDeleteTodoMutation();
  const [addTodo, { isLoading: addLoading }] = useAddTodoMutation();
  const [editTodo, { isLoading: editLoading }] = useEditTodoMutation();

  if (isLoading) return <p className="p-10 text-center">Loading...</p>;
  if (isError) return <p className="p-10 text-center">Error...</p>;
  
  const handleAdd = async () => {
    if (addValue.trim() == "") return;
    await addTodo({ name: addValue, status: false }).unwrap();
    setAddValue("");
  };

  const handleEdit = async () => {
    if (!activeId) return;
    await editTodo({ id: activeId, name: editValue }).unwrap();
    setIsModalOpen(false);
  };

  return (
    <div className="mx-auto mt-10 max-w-xl space-y-6 p-4">

      <div className="flex gap-2">
        <Input
          placeholder="Enter name"
          value={addValue}
          onChange={(e) => setAddValue(e.target.value)}
        />
        <Button
          type="primary"
          onClick={handleAdd}
          loading={addLoading}
        >
          Add
        </Button>
      </div>

      <div className="space-y-3">
        {data?.map((e: ITodo) => (
          <div
            key={e.id}
            className="flex items-center justify-between rounded-xl border bg-white p-4 shadow-sm"
          >
            <h3 className="font-medium">{e.name}</h3>

            <div className="flex gap-2">
              <Button
                onClick={() => {
                  setActiveId(e.id);
                  setEditValue(e.name);
                  setIsModalOpen(true);
                }}
                loading={editLoading && activeId === e.id}
              >
                Edit
              </Button>

              <Button
                danger
                loading={deleteLoading && activeId === e.id}
                onClick={() => {
                  setActiveId(e.id);
                  deleteTodo(e.id);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        title="Edit user"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleEdit}
        okText="Save"
      >
        <Input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          placeholder="Edit name"
        />
      </Modal>
    </div>
  );
}
