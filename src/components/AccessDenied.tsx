import React from 'react';

export interface AccessDeniedProps {
    message?: string;
}

export const AccessDenied: React.FC<AccessDeniedProps> = ({
    message = 'У вас нет прав для просмотра этого раздела.',
}) => {
    return (
        <div role="alert" style={{ padding: '16px', color: '#d32f2f', border: '1px solid #d32f2f', borderRadius: '4px' }}>
            {message}
        </div>
    );
};