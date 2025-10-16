import Model,  { attr } from '@ember-data/model';

export default class ItemModel extends Model {
  @attr('string') name;
  @attr('number') stock;
  @attr('date') createdAt;
  @attr('date') updatedAt;
}
