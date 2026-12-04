// Todo href/src interno passa por aqui (BASE_URL = /portfolio no staging; vazio/"/" no domínio final).
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
