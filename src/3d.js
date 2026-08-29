import React, { useState } from 'react';
function FormExample() {
  const [name, setName] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted Name: ${name}`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <label>Name: </label>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}
export default FormExample;