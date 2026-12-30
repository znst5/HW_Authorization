import React from 'react';
import { type WithAuthorizationProps } from '../types';

export interface AdminPanelProps extends WithAuthorizationProps {
    title?: string;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ title = 'Админская панель', currentUser }) => {
    return (
        <div>
            <h2>{title}</h2>
            <p>Добро пожаловать! Ваши роли: {currentUser?.roles.join(', ')}</p>
        </div>
    );
};