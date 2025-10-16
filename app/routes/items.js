import Route from '@ember/routing/route';

export default class ItemsRoute extends Route {
  queryParams = {
    page: { refreshModel: true },
    per_page: { refreshModel: true },
  };

//   model(params) {
//     const page = params.page ?? 1;
//     const per_page = params.per_page ?? 30;

//     // store.query envía ?page=..&per_page=.. (verifica nombres con tu backend)
//     return this.store.query('item', { page, per_page });
//   }

  async model(params) {
    try {
        return await this.store.query('item', { page: params.page ?? 1, per_page: params.per_page ?? 30 });
    } catch (err) {
        // opcional: this.transitionTo('error') o lanzar para que se muestre el template error.hbs
        throw err;
    }
}
}
