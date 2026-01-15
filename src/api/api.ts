import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface ITodo {
  status: boolean;
  name: string;
  id: string;
}

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://68c81b905d8d9f5147345274.mockapi.io/",
  }),
  tagTypes: ["Student"],
  endpoints: (builder) => ({
    getTodo: builder.query<ITodo[], void>({
      query: () => "students",
      providesTags: ["Student"],
    }),

    addTodo: builder.mutation<ITodo, Partial<ITodo>>({
      query: (body) => ({
        url: "students",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Student"],
    }),

    editTodo: builder.mutation<ITodo, { id: string; name: string }>({
      query: ({ id, name }) => ({
        url: `students/${id}`,
        method: "PUT",
        body: { name },
      }),
      invalidatesTags: ["Student"],
    }),

    deleteTodo: builder.mutation<void, string>({
      query: (id) => ({
        url: `students/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Student"],
    }),
  }),
});

export const {
  useGetTodoQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
} = todoApi;
