import { useEffect, useRef } from "react";

export default function useSosTrigger(onSOS) {
  const clickCount = useRef(0);
  const timer = useRef(null);

  const registerClick = () => {
    clickCount.current += 1;

    if (timer.current) clearTimeout(timer.current);

    // Reinicia contagem em 2 segundos
    timer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 2000);

    // Se clicar 6x rapidamente
    if (clickCount.current >= 6) {
      clickCount.current = 0;
      if (onSOS) onSOS();
    }
  };

  useEffect(() => {
    // Retorna função para ser chamada por botão invisível
    // Ex: registerClick()
  }, []);

  return registerClick;
}
