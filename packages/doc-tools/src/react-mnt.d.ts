import type { MntComponentType } from 'react-mnt';

// react-mnt 1.2 components are plain functions, so React still reads displayName from them,
// but its MntComponent type no longer declares the property.
declare module 'react-mnt' {
  // The defaults stay with the original declaration, which merging allows.
  interface MntComponent<TElement extends MntComponentType, Props extends object> {
    displayName?: string;
  }
}
