import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoFilter } from './components/TodoFilter';
import { TodoList } from './components/TodoList';
import './App.css';

export default function App() {
  const {
    todos, filter, setFilter,
    addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted,
    activeCount, completedCount, totalCount,
  } = useTodos();

  const today = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Todo</h1>
        <p className="app__date">{today}</p>
        {totalCount > 0 && (
          <p className="app__progress">
            {completedCount} / {totalCount} 完了
          </p>
        )}
      </header>

      <section className="app__section app__section--input">
        <TodoInput onAdd={addTodo} />
      </section>

      <section className="app__section app__section--filter">
        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
          totalCount={totalCount}
        />
      </section>

      <section className="app__list">
        <TodoList
          todos={todos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </section>

      {totalCount > 0 && (
        <footer className="app__footer">
          <span className="app__count">
            {activeCount === 0 ? 'すべて完了！🎉' : `${activeCount} 件 未完了`}
          </span>
          {completedCount > 0 && (
            <button className="app__clear-btn" onClick={clearCompleted}>
              完了済みを削除 ({completedCount})
            </button>
          )}
        </footer>
      )}
    </div>
  );
}
