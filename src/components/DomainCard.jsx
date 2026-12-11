/*
 * ----------	---	---------------------------------------------------------
 * File: DomainCard.jsx
 * Project: time-tracker
 * File Created: Saturday, 30th May 2026 4:02:14 pm
 * Author: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Last Modified: Sunday, 31st May 2026 8:56:31 pm
 * Modified By: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Copyright (c) 2026 Ilma Co.
 * ----------	---	---------------------------------------------------------
 */

import { formatTime } from "../scripts/helpers.js";
import clsx from "clsx";
export default function DomainCard({ domain, className, ...props }) {

   return (
      <div className={clsx("domain-card", "box-color", className)} {...props}>
         <img className="domain-icon icon-32" src={domain.icon} />
         <div className="info">
            <h3 className="domain-name">{domain.name}</h3>
            <p className="total-time">{formatTime(domain.totalTime)}</p>
         </div>
      </div>
   );
}