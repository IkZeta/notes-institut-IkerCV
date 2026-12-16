import { homeView } from '../views/home.view.js';

export function getHome(req, res) {
  res.json(homeView());
}
