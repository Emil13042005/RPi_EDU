import { useState } from 'react';
import './EnrollButton.css';

const EnrollButton = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleEnroll = () => {
    if (status !== 'idle') return;
    setStatus('loading');
    
    // Имитация отправки запроса на сервер (1 секунда)
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <button 
      className={`enroll-btn ${status}`} 
      onClick={handleEnroll}
      disabled={status === 'success'}
    >
      {status === 'idle' && 'Записаться на курс'}
      {status === 'loading' && 'Записываем...'}
      {status === 'success' && '✓ Вы успешно записаны!'}
    </button>
  );
};

export default EnrollButton;