import { useState } from "react";

export type AccordionItem = {
  title: string;
  children: React.ReactNode;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<boolean[]>(() => items.map(() => true));

  return (
    <div className="sub-cont">
      <ul>
        {items.map((item, i) => (
          <li key={item.title} className={`group${open[i] ? " active" : ""}`}>
            <div className="tit">
              <a
                href={`#sec-${i}`}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
                }}
              >
                {item.title}
              </a>
            </div>
            {open[i] ? (
              <div className="cnt" id={`sec-${i}`}>
                {item.children}
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
