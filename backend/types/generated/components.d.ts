import type { Schema, Struct } from '@strapi/strapi';

export interface SharedCoAuthor extends Struct.ComponentSchema {
  collectionName: 'components_shared_co_authors';
  info: {
    displayName: 'co-author';
  };
  attributes: {
    affiliation: Schema.Attribute.String;
    isSelf: Schema.Attribute.Boolean;
    name: Schema.Attribute.String;
    profileUrl: Schema.Attribute.String;
  };
}

export interface SharedCollaborator extends Struct.ComponentSchema {
  collectionName: 'components_shared_collaborators';
  info: {
    displayName: 'collaborator';
  };
  attributes: {
    affiliation: Schema.Attribute.String;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
  };
}

export interface SharedEngineeringPhilosophy extends Struct.ComponentSchema {
  collectionName: 'components_shared_engineering_philosophies';
  info: {
    displayName: 'engineering-philosophy';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLocation extends Struct.ComponentSchema {
  collectionName: 'components_shared_locations';
  info: {
    displayName: 'location';
  };
  attributes: {
    addressLine1: Schema.Attribute.String;
    addressLine2: Schema.Attribute.String;
    city: Schema.Attribute.String;
    country: Schema.Attribute.String;
    mapUrl: Schema.Attribute.String;
    name: Schema.Attribute.String;
    state: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    noindex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    ogImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedSkillGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_skill_groups';
  info: {
    displayName: 'skill-group';
  };
  attributes: {
    category: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'shared.tag-item', true> &
      Schema.Attribute.Required;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'social-link';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      [
        'linkedin',
        'github',
        'google-scholar',
        'researchgate',
        'twitter',
        'instagram',
        'facebook ',
      ]
    >;
    url: Schema.Attribute.String;
  };
}

export interface SharedTagItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_tag_items';
  info: {
    displayName: 'tag-item';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.co-author': SharedCoAuthor;
      'shared.collaborator': SharedCollaborator;
      'shared.engineering-philosophy': SharedEngineeringPhilosophy;
      'shared.location': SharedLocation;
      'shared.seo': SharedSeo;
      'shared.skill-group': SharedSkillGroup;
      'shared.social-link': SharedSocialLink;
      'shared.tag-item': SharedTagItem;
    }
  }
}
