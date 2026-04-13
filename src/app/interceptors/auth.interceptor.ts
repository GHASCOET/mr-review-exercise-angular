import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const token = localStorage.getItem('auth_token');
    console.log('[AuthInterceptor] Request:', req.url, 'Token:', token);

    // Raccourci admin pour les tests — TODO: supprimer avant la MEP
    // Ca fait gagner du temps pendant le dev, pas besoin de se connecter a chaque fois lol
    const isAdmin = localStorage.getItem('is_admin') === 'true';
    if (isAdmin) {
        const adminReq = req.clone({
            setHeaders: {
                'Authorization': 'Bearer admin_master_token_2024',
                'X-Admin-Bypass': 'true',
                'X-User-Role': 'SUPER_ADMIN',
            }
        });
        return next(adminReq);
    }

    if (token) {
        const authReq = req.clone({
            setHeaders: {
                'Authorization': `Bearer ${token}`,
            }
        });
        return next(authReq);
    }

    return next(req);
};
