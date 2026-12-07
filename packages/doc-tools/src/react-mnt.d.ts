import type { BaseObject, MntComponentType } from 'react-mnt';

// react-mnt 1.2 components are plain functions, so React still reads displayName from them,
// but its MntComponent type no longer declares the property.
declare module 'react-mnt' {
  interface MntComponent<
    TElement extends MntComponentType = any,
    Props extends object = BaseObject
  > {
    displayName?: string;
  }
}
