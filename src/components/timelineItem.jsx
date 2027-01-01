import React from "react";
function TimelineItem({year, title, duration, details}) {
    return(
        <ol className="flex flex-col relative border-l-2 border-gruvbox-light-border dark:border-gruvbox-border">
            <li className="mb-10 ml-4">
                <div className="absolute w-3 h-3
                 bg-gruvbox-light-yellow dark:bg-gruvbox-yellow rounded-full mt-1.5 -left-1.5 border border-gruvbox-light-bg dark:border-gruvbox-bg"/>
                <div className="flex flex-wrap gap-4 flex-row items-center justify-start text-xs md:text-sm">
                    <span className="inline-block px-2 py-1 font-semibold text-gruvbox-light-bg-hard bg-gruvbox-light-aqua dark:bg-gruvbox-aqua dark:text-gruvbox-bg-hard rounded-md">
                        {year}
                    </span>
                    <h3 className="text-lg font-semibold text-gruvbox-light-fg dark:text-gruvbox-fg">{title}</h3>
                    <div className="my-1 text-sm font-normal leading-none text-gruvbox-light-fg-muted dark:text-gruvbox-fg-muted">{duration}</div>

                    
                </div>
                <p className="my-2 text-base font-normal text-gruvbox-light-fg-muted dark:text-gruvbox-fg-muted">{details}

                </p>

            
            </li>

        </ol>
    )
}
export default TimelineItem;