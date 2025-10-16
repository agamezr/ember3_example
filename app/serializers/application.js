//import JSONAPISerializer from '@ember-data/serializer/json-api';
import { ActiveModelSerializer } from 'active-model-adapter';

export default class ApplicationSerializer extends ActiveModelSerializer {

    normalizeResponse(store, primaryModelClass, payload, id, requestType) {
    const meta = payload.meta;
    const normalizedPayload = { items: payload.items };
    const response = super.normalizeResponse(store, primaryModelClass, normalizedPayload, id, requestType);
    response.meta = meta;
    return response;
  }
}
