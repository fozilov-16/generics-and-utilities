import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface ITodo {
  id: string;
  name: string;
  status: boolean;
}

type CreateTodoDto = Pick<ITodo, "name" | "status">;
type UpdateTodoDto = Partial<Pick<ITodo, "name" | "status">>;

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://68c81b905d8d9f5147345274.mockapi.io/",
  }),
  tagTypes: ["Todo"],
  endpoints: (builder) => ({
    getTodo: builder.query<ITodo[], void>({
      query: () => "students",
      providesTags: ["Todo"],
    }),

    addTodo: builder.mutation<ITodo, CreateTodoDto>({
      query: (body) => ({
        url: "students",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Todo"],
    }),

    editTodo: builder.mutation<ITodo, { id: string; body: UpdateTodoDto }>({
      query: ({ id, body }) => ({
        url: `students/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Todo"],
    }),

    deleteTodo: builder.mutation<void, string>({
      query: (id) => ({
        url: `students/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
});

export const {
  useGetTodoQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
} = todoApi;
