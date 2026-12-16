import * as modulsService from '../services/moduls.service.js';
import { modulsView } from '../views/moduls.view.js';

export async function getModuls(req, res) {
  const moduls = await modulsService.getModulsForUser(req.user);

  res.json(modulsView(moduls));
}
