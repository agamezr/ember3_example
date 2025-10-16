//import JSONAPIAdapter from '@ember-data/adapter/json-api';
import ActiveModelAdapter from 'active-model-adapter';

export default class ApplicationAdapter extends ActiveModelAdapter {
  host = 'http://localhost:3000';
  namespace = '';

  // Opcional: log para verificar que sí lo use
  constructor() {
    super(...arguments);
    console.log('✅ ApplicationAdapter loaded with host:', this.host);
  }
}
