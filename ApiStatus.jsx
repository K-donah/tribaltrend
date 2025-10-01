import React from 'react';
import LoadingSpinner from './LoadingSpinner';

function ApiStatus({ message, type }) {
  return (
    <div className={`api-status api-${type}`}>
      {type === 'loading' && <LoadingSpinner />}
      {message}
    </div>
  );
}

export default ApiStatus;