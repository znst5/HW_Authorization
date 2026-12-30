import React, { useState } from 'react';
import { withAuthorization } from './hoc/withAuthorization';
import { AdminPanel } from './components/AdminPanel';
import { type CurrentUser } from './types';

// Указание ролей
const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin', 'superadmin']);

export const App: React.FC = () => {
    const [user, setUser] = useState<CurrentUser | null>({ roles: ['user'] });

    return (
        <div style={{ padding: '20px' }}>
            <h1>Тестирование прав доступа</h1>
            <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                <button onClick={() => setUser({ roles: ['admin'] })}>Войти как Admin</button>
                <button onClick={() => setUser({ roles: ['user', 'editor'] })}>Войти как User</button>
                <button onClick={() => setUser(null)}>Выйти</button>
            </div>

            { }
            <AdminPanelWithAuth currentUser={user} title="Панель управления системой" />
        </div>
    );
};

export default App;