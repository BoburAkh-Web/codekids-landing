/** Motion kerak bo‘lganda yuklanadi. Shu paytgacha sahifa usiz ham to‘liq ishlaydi. */
export const loadMotion = () => import("motion/react");

/**
 * Element birinchi marta ekranga kirganda `onEnter` ishlaydi.
 * Pastdagi elementlar uchun `onArm` oldinroq chaqiriladi: yashirish faqat Motion tayyor bo‘lgach.
 */
export function onceInView(
  el: Element,
  amount: number,
  onArm: () => void,
  onEnter: (motion: Awaited<ReturnType<typeof loadMotion>>) => void,
): () => void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => undefined;
  let stopped = false;
  let enter: IntersectionObserver | undefined;

  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      near.disconnect();
      loadMotion().then(
        (motion) => {
          // Element allaqachon ko‘rinib turgan bo‘lsa, uni yashirib miltillatmaymiz.
          if (stopped || el.getBoundingClientRect().top < innerHeight) return;
          onArm();
          enter = new IntersectionObserver(
            ([hit]) => {
              if (!hit?.isIntersecting) return;
              enter?.disconnect();
              onEnter(motion);
            },
            { threshold: amount },
          );
          enter.observe(el);
        },
        () => undefined,
      );
    },
    { rootMargin: "0px 0px 900px 0px" },
  );
  near.observe(el);

  return () => {
    stopped = true;
    near.disconnect();
    enter?.disconnect();
  };
}
