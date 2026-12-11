/*
 * ----------	---	---------------------------------------------------------
 * File: SettingsButton.jsx
 * Project: time-tracker
 * File Created: Sunday, 31st May 2026 5:06:28 pm
 * Author: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Last Modified: Sunday, 31st May 2026 9:00:21 pm
 * Modified By: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Copyright (c) 2026 Ilma Co.
 * ----------	---	---------------------------------------------------------
 */

import clsx from "clsx";

export default function SettingsButton({ className, ...props }) {
   const openSettingsPage = () => {
      chrome.tabs.create({
         url: window.chrome.runtime.getURL("settings.html"),
      });
   };
   return (

      <button className={clsx("btn w-full", className)} onClick={openSettingsPage} {...props}>
         Settings
      </button>



   )
}