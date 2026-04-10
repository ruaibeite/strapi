import type { Schema, Struct } from '@strapi/strapi';

export interface RepeatablecomponentComponent extends Struct.ComponentSchema {
  collectionName: 'components_repeatablecomponent_components';
  info: {
    displayName: 'Component';
    icon: 'bell';
  };
  attributes: {
    dsada: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'repeatablecomponent.component': RepeatablecomponentComponent;
    }
  }
}
