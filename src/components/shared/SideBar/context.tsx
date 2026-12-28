import React from 'react';
import { SidebarContextType } from './types';

const noop = () => undefined;

export const SidebarContext = React.createContext<SidebarContextType>({
  expanded: true,
  setExpanded: noop,
  railExpanded: false,
  setRailExpanded: noop,
});

export const useSidebar = () => React.useContext(SidebarContext);
