import React from "react";
function PortfolioItem({ title, imgUrl, stack, link, description}) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="overflow-hidden rounded-md border-2 border-gruvbox-light-border bg-gruvbox-light-bg-soft transition-colors group-hover:border-gruvbox-light-orange dark:border-gruvbox-border dark:bg-gruvbox-bg-soft dark:group-hover:border-gruvbox-yellow">
        <img
          src={imgUrl}
          alt={title}
          className="h-36 w-full cursor-pointer object-cover md:h-48"
        />

        <div className="w-full p-4">
          <h3 className="mb-2 text-lg font-semibold md:mb-3 md:text-xl">
            {title}
          </h3>

          <p className="max-h-0 overflow-hidden text-sm text-gruvbox-light-aqua opacity-0 transition-all duration-300 group-hover:mb-3 group-hover:max-h-40 group-hover:opacity-100 dark:text-gruvbox-aqua">
            {description}
          </p>

          <p className="flex flex-row flex-wrap items-center justify-start gap-2 text-xs md:text-sm">
            {stack.map((item) => (
              <span
                key={item}
                className="inline-block rounded-md border-2 border-gruvbox-light-border bg-gruvbox-light-bg-hard px-2 py-1 font-semibold text-gruvbox-light-aqua dark:border-gruvbox-border dark:bg-gruvbox-bg-soft dark:text-gruvbox-aqua"
              >
                {item}
              </span>
            ))}
          </p>
        </div>
      </div>
    </a>
  );
}

export default PortfolioItem;
