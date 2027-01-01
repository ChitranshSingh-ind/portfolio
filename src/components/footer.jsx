import React from "react";
function Footer() {
    return(
        <div clasName="py=5 text-center ">
            <p className="text-center text-sm mt-2 text-gruvbox-light-fg-muted dark:text-gruvbox-fg-muted">
                &copy; {new Date().getFullYear()} Chitransh Singh. All rights reserved.
            </p>

        </div>
    )
}
export default Footer;