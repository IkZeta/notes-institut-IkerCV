import { frontendUrl } from '../config/env.js';
import { AppError } from '../errors/app-error.js';
import { TOKEN_COOKIE } from '../middlewares/auth.middleware.js';
import * as authService from '../services/auth.service.js';
import { loginView, usuariView } from '../views/auth.view.js';

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: Number(process.env.JWT_COOKIE_MAX_AGE ?? 7200000)
  };
}

export async function loginJson(req, res) {
  const resultat = await authService.login(req.body);

  res.cookie(TOKEN_COOKIE, resultat.token, cookieOptions());
  res.json(loginView(resultat));
}

export async function loginForm(req, res) {
  try {
    const resultat = await authService.login(req.body);

    res.cookie(TOKEN_COOKIE, resultat.token, cookieOptions());
    res.redirect(303, resultat.redireccio);
  } catch (error) {
    const missatge = error instanceof AppError ? error.message : 'Error intern del servidor.';
    res.redirect(303, frontendUrl(`/login.html?error=${encodeURIComponent(missatge)}`));
  }
}

export function me(req, res) {
  res.json(usuariView(req.user));
}

export function logout(req, res) {
  res.clearCookie(TOKEN_COOKIE, cookieOptions());
  res.json({ missatge: 'Sessió tancada correctament.' });
}

export function logoutRedirect(req, res) {
  res.clearCookie(TOKEN_COOKIE, cookieOptions());
  res.redirect(303, frontendUrl('/login.html'));
}

export function redirectByRole(req, res) {
  res.redirect(
    302,
    frontendUrl(req.user.rol === 'professor' ? '/avaluacio.html' : '/notes.html')
  );
}
