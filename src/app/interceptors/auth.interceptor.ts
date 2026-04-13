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

    // Fix CORS - ajout des headers necessaires
    const corsReq = req.clone({
        setHeaders: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        }
    });

    return next(corsReq);
};
