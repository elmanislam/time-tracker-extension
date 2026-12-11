/*
 * ----------	---	---------------------------------------------------------
 * File: App.jsx
 * Project: time-tracker
 * File Created: Saturday, 30th May 2026 4:02:14 pm
 * Author: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Last Modified: Sunday, 31st May 2026 10:21:02 pm
 * Modified By: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Copyright (c) 2026 Ilma Co.
 * ----------	---	---------------------------------------------------------
 */


import React, { useEffect, useState } from 'react';
import './App.css'
import DarkModeButton from "./components/DarkModeButton.jsx";
import SettingsButton from './components/SettingsButton.jsx';
import DeleteButton from './components/DeleteButton.jsx';
import DomainCardContainer from "./components/DomainCardContainer.jsx";
import { DOMLIST, themeLbs } from "./labels/labels.js";
import "./styles/styles.css"
import { sortByLbs } from "./labels/labels.js";
function App() {

   const [userDomainList, setUserDomainList] = useState(null);

   /* Send a message to background script to get user config and domain list when popup loads */
   useEffect(() => {

      window.chrome.runtime.sendMessage(
         { isPopup: true, requestUserConfig: true },
         function (response) {
            window.chrome.storage.local.get(
               [DOMLIST, themeLbs.theme],
               (result) => {
                  setUserDomainList(result[DOMLIST] || null);
                  console.log("user data is ", result);
               }
            );
         }
      );

   }, []);

   return (
      <div className="body-color w-full h-auto flex flex-col p-3">
         <header className="mb-3 mt-1">
            <img src="img/logo-32.png" />
            <h1 class="text-2xl">
               <b className="font-semibold">Time</b> Tracker
            </h1>
            <div className="button-panel">
               <DeleteButton />
               <DarkModeButton />
            </div>
         </header>
         <div className="card box-color border-bottom">
            <h2 className="text-xl">Current site</h2>
         </div>
         {userDomainList && (
            <DomainCardContainer userDomainList={userDomainList} numCards={1} sortBy={sortByLbs.lastVisited} />
         )}
         <div className="card box-color border-bottom">
            <h2 className="text-xl">Your Top Sites</h2>
         </div>
         {userDomainList && (
            <DomainCardContainer userDomainList={userDomainList} numCards={5} sortBy={sortByLbs.time} />
         )}
         <SettingsButton className="mt-3" />

      </div>
   );
}

export default App;
