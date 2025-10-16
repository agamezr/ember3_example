import Controller from '@ember/controller';
import { action } from '@ember/object';

export default class ItemsController extends Controller {
  queryParams = ['page', 'per_page'];
  page = 1;
  per_page = 30;

  @action
  goToPage(num) {
    // valida rangos
    const total = this.model?.meta?.total_pages ?? 1;
    if (num < 1) num = 1;
    if (num > total) num = total;
    this.set('page', num);
  }
}
