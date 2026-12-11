/*********************************************
 Author: Elman I.
 Email: elmanislam123@gmail.com

 Creation Date: 2024-06-22 10:59:03
 Last Modification Date: 2025-07-19 21:19:36

*********************************************/
import { createDomainList } from "./classes/domain-list.mjs";

let myDomains;
let currentDomainName = null;

const readLocalStorage = async (key) => {
   return new Promise((resolve) => {
      chrome.storage.local.get([key], function (result) {
         if (result[key] === undefined) {
            resolve({});
         } else {
            resolve(result[key]);
         }
      });
   });
};


(async function () {
   // onboarding for extension download
   chrome.runtime.onInstalled.addListener(() => {
      console.log("you just installed time tracker");
   });
   // load stored data from previous browsing sessions into 'myDomains' list structure

   // This line deletes user storage
   // chrome.storage.local.remove("domList");

   let tempList = await readLocalStorage("domList");

   console.log("loaded: ", tempList);

   myDomains = createDomainList(tempList);
   console.log("running test: ");
   myDomains.test();

   myDomains.storeList();

   // event listener for App.jsx
   chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

      if (request.message === "deleteData") {

         try {
            myDomains = createDomainList();
            sendResponse({ success: true, message: "Data deleted successfully" });
         } catch (error) {

            console.error("Error occurred while deleting data:", error);
            sendResponse({ success: false, message: "Failed to delete data" });
         }
      }

      let userConfigData = {
         theme: "light",
      };
      // stop timer and store domain when time-tracker popup opens
      if (request.isPopup) {
         myDomains.stopTimer(currentDomainName);
         myDomains.storeList();
      }

      if (request.requestUserConfig) {
         userConfigData = {};
      }
      // Return true to indicate you want to send a response asynchronously
      sendResponse(userConfigData);
   });

   // event listeners for tab and window changes
   chrome.tabs.onActivated.addListener(getCurrentTab);
   chrome.tabs.onUpdated.addListener(getCurrentTab);
   chrome.windows.onFocusChanged.addListener(getCurrentTab);
})();

async function getCurrentTab(window) {
   // check if no window is open or focused

   console.log("window changed: ", window);
   if (window == chrome.windows.WINDOW_ID_NONE) {
      myDomains.stopTimer(currentDomainName);
      myDomains.storeList();

      // no tab is being focused
      console.log("no window is focused");
      return;
   }

   let queryOptions = { active: true, lastFocusedWindow: true };
   let [tab] = await chrome.tabs.query(queryOptions);

   // there are no tabs
   if (!tab) return;
   console.log("current tab: ", tab);
   myDomains.stopTimer(currentDomainName);

   currentDomainName = getDomainName(tab.url);
   myDomains.setCurrDom(currentDomainName);
   // page is loading or is invalid
   if (!currentDomainName) return;

   myDomains.addOrStartTimer(currentDomainName, tab.favIconUrl);

   myDomains.storeList(currentDomainName);
   console.log("Domains: ", myDomains.test());
   // myDomains.test();
}
function getDomainName(url) {
   if (!url || url === "") return null;
   try {
      const parsedUrl = new URL(url);
      return parsedUrl.hostname;
   } catch (e) {
      console.error(`Invalid URL: ${url}`, e);
      return null;
   }
}
