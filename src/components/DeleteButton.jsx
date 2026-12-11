/*
 * ----------	---	---------------------------------------------------------
 * File: DeleteButton.jsx
 * Project: time-tracker
 * File Created: Sunday, 31st May 2026 9:26:58 pm
 * Author: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Last Modified: Sunday, 31st May 2026 10:02:47 pm
 * Modified By: Elman Islam (elmanislam123@gmail.com)
 * -----
 * Copyright (c) 2026 Ilma Co.
 * ----------	---	---------------------------------------------------------
 */

import clsx from "clsx";

export default function DeleteButton({ className, ...props }) {

   const handleDelete = () => {
      console.log("Delete button clicked");
      window.chrome.runtime.sendMessage(
         { message: "deleteData" },
         function (response) {
            if (response && response.success) {

               console.log(response.message);
            } else {
               console.error(response ? "ERROR: " + response.message : "ERROR: No response from background script");
            }
         }
      )
   };


   return (

      <button className={clsx("cursor-pointer", className)} {...props} onClick={handleDelete}>
         <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="currentColor"
         >
            <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v10h-2V9zm4 0h2v10h-2V9z" />
         </svg>
      </button>



   )
}