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

export interface SolutionAdvantage extends Struct.ComponentSchema {
  collectionName: 'components_solution_advantages';
  info: {
    displayName: 'advantage';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'repeatablecomponent.component': RepeatablecomponentComponent;
      'solution.advantage': SolutionAdvantage;
    }
  }
}
