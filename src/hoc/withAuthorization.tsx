import React, { type ComponentType, useMemo } from 'react';
import { AccessDenied } from '../components/AccessDenied';
import { type WithAuthorizationProps } from '../types';

// Контроль доступа к компоненту
export function withAuthorization<P extends object>(
    WrappedComponent: ComponentType<P>,
    allowedRoles: string[],
    FallbackComponent: ComponentType = AccessDenied
) {
    const AuthorizedComponent: React.FC<P & WithAuthorizationProps> = React.memo((props) => {
        const { currentUser } = props;

        const hasAccess = useMemo(() => {
            if (!currentUser || !Array.isArray(currentUser.roles)) {
                return false;
            }

            // Проверка пересечения ролей
            return allowedRoles.some((role) => currentUser.roles.includes(role));
        }, [currentUser]);

        if (!hasAccess) {
            return <FallbackComponent />;
        }

        // Передача исходных пропсов
        return <WrappedComponent {...(props as P)} />;
    });

    const wrappedName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
    AuthorizedComponent.displayName = `withAuthorization(${wrappedName})`;

    return AuthorizedComponent;
}