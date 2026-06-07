import type { Todo, FilterType } from '../types/todo';
import { TodoItem } from './TodoItem';

interface Props {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const EMPTY: Record<FilterType, { icon: string; text: string; sub: string }> = {
  all: {
    icon: '📝',
    text: 'タスクがありません',
    sub: '上の入力欄からタスクを追加してみましょう',
  },
  active: {
    icon: '✨',
    text: '未完了のタスクはありません',
    sub: 'すべてのタスクが完了しています！',
  },
  completed: {
    icon: '🎉',
    text: '完了済みのタスクはありません',
    sub: 'タスクを完了するとここに表示されます',
  },
};

export function TodoList({ todos, filter, onToggle, onDelete, onEdit }: Props) {
  if (todos.length === 0) {
    const { icon, text, sub } = EMPTY[filter];
    return (
      <div className="empty-state">
        <div className="empty-state__icon">{icon}</div>
        <p className="empty-state__text">{text}</p>
        <p className="empty-state__sub">{sub}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className="todo-list__item">
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </li>
      ))}
    </ul>
  );
}
