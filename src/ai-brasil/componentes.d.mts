import type { ComponentType, createElement } from 'react';
export type PageProps = { site: string };
export function makeComponents(h: typeof createElement): {
  AnelDeLinks: ComponentType<PageProps>;
  Memberships: ComponentType;
  MapaDoEcossistema: ComponentType<PageProps>;
};
