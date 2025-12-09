import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Todo {
  id: string;
  text: string;
  done: boolean;
}
interface TodoState {
  list: Todo[];
}
const initialState: TodoState = {
  list: []
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>)=> {
      state.list.push({
        id: crypto.randomUUID(),
        text: action.payload,
        done: false
      })
    },
    toggleTodo: (state, action: PayloadAction<string>)=> {
      const todo = state.list.find(t =>t.id === action.payload);
      if(todo){
        todo.done = !todo.done;
      }
    },
    removeTodo: (state, action: PayloadAction<string>)=>{
      state.list = state.list.filter(t=> t.id !== action.payload);
    }
  }
})

export const { addTodo, toggleTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;
