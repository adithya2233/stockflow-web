import React from "react";

import { sidebarNav } from "../../../data/nav";

function SidebarNavItem({ item }) {
  const { badge, label, icon: Icon } = item;

  return <li>
   <div className="flex items-center gap-3 w-full h-11 px-3 text-left text-sm font-medium">
 <Icon className="size-4 shrink-0" />
    <span>{label}</span>
    {badge && <span className="ml-auto bg-[#e85d38] px-1.5 py-0 rounded-full text-white text-[11px] font-semibold">{badge}</span>}
   </div>
  </li>;
}

function SidebarNav() {
  return (
    <div>
      {/* <SidebarNavItem item={{label: 'Item 1'}}/>
      <SidebarNavItem item={{label: 'Item 2'}}/>
      <SidebarNavItem item={{label: 'Item 3'}}/>  
      <SidebarNavItem item={{label: 'Item 4'}}/>   */}
      <ul className="space-y-1">
        {sidebarNav.map((item) => (
        <SidebarNavItem item={item} />
      ))}
      </ul>
    </div>
  );
}

export default SidebarNav;
