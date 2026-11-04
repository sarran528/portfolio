import { useEffect, useState } from "react";

export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      {
         rootMargin: "-40% 0px -55% 0px",
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

  //   if (e.isIntersecting) {
  // console.log("active:", e.target.id);
  // setActiveId(e.target.id);


    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
