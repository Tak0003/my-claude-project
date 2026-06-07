import { useState } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState('');

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };

  return (
    <div className="input-row">
      <input
        type="text"
        className="input-row__field"
        placeholder="新しいタスクを入力... (Enter で追加)"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && submit()}
        autoFocus
      />
      <button
        className="input-row__btn"
        onClick={submit}
        disabled={!value.trim()}
      >
        追加
      </button>
    </div>
  );
}
