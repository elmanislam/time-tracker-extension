/*
 * ----------	---	---------------------------------------------------------
 * File: DomainCardContainer.jsx
 * Project: time-tracker
 * File Created: Saturday, 30th May 2026 4:02:08 pm
 * Author: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Last Modified: Sunday, 31st May 2026 10:23:33 pm
 * Modified By: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Copyright (c) 2026 Ilma Co.
 * ----------	---	---------------------------------------------------------
 */

import DomainCard from "./DomainCard.jsx";
import { sortByLbs } from "../labels/labels.js";
import clsx from "clsx";
function getSortedDomainList(domainList, sortBy = sortByLbs.time) {
   sortBy = sortBy.toLowerCase().trim();
   return Object.keys(domainList).sort(function (a, b) {
      switch (sortBy) {
         case sortByLbs.alphabetical:
            return domainList[a].name - domainList[b].name;
         case sortByLbs.lastVisited:
            return domainList[b].lastVisitTime - domainList[a].lastVisitTime;
         default:
            return domainList[b].totalTime - domainList[a].totalTime;
      }
   });
}

export default function DomainCardContainer({ userDomainList, numCards = 5, sortBy = sortByLbs.time, className, ...props }) {

   const sortedList = getSortedDomainList(userDomainList, sortBy);
   console.log("sorted list is ", sortedList);
   let domainCards = []
   let i = 0;
   sortedList.forEach((domainName) => {
      if (i >= numCards) return;
      domainCards.push(<DomainCard domain={userDomainList[domainName]} />);
      i++;
   });

   return (
      <div className={clsx("domain-card-container box-color", className)} {...props}>
         {domainCards}
      </div>
   );
}