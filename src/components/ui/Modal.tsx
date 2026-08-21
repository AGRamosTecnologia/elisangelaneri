"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * Casca reutilizável de modal, sobre o <dialog> nativo.
 *
 * O elemento nativo já entrega camada superior, focus trap, Escape e
 * inertização do restante da página — reimplementar isso à mão só
 * adicionaria bugs. Aqui ficam apenas as partes que o nativo não cobre:
 * animação de saída (o React desmontaria antes da transição terminar),
 * travamento do scroll do body e devolução do foco ao gatilho.
 */

const ENTER_MS = 320;
const EXIT_MS = 200;

type ModalCloseContextValue = { requestClose: () => void };

const ModalCloseContext = createContext<ModalCloseContextValue | null>(null);

/** Permite que qualquer conteúdo do modal dispare o fechamento animado. */
export function useModalClose(): ModalCloseContextValue {
  const context = useContext(ModalCloseContext);
  if (!context) {
    throw new Error("useModalClose precisa estar dentro de <Modal>.");
  }
  return context;
}

type ModalProps = {
  /** id do heading que dá nome ao diálogo. */
  labelledBy: string;
  onClose: () => void;
  children: React.ReactNode;
  /** Classes do painel — cada modal mantém sua própria superfície. */
  panelClassName?: string;
  /** Largura do diálogo no desktop. */
  widthClassName?: string;
  /**
   * "sheet" ancora o painel na base no mobile (bottom sheet) e centraliza a
   * partir de sm. "center" centraliza em todas as larguras.
   */
  placement?: "sheet" | "center";
};

export function Modal({
  labelledBy,
  onClose,
  children,
  panelClassName = "",
  widthClassName = "sm:w-[min(42rem,calc(100vw-3rem))]",
  placement = "center",
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [state, setState] = useState<"closed" | "open">("closed");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    // Um quadro depois para que a transição de entrada tenha de onde partir
    const raf = window.requestAnimationFrame(() => setState("open"));

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(closeTimer.current);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, []);

  const requestClose = useCallback(() => {
    if (closeTimer.current) return; // fechamento já em andamento
    setState("closed");
    const delay = prefersReducedMotion ? 0 : EXIT_MS;
    closeTimer.current = window.setTimeout(onClose, delay);
  }, [onClose, prefersReducedMotion]);

  const isSheet = placement === "sheet";

  return (
    <dialog
      ref={dialogRef}
      data-modal=""
      data-state={state}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        // Escape: assumimos o controle para que a saída seja animada
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) requestClose();
      }}
      className={`max-h-none max-w-none bg-transparent p-0 backdrop:bg-brand-950/70 ${
        isSheet
          ? "fixed inset-x-0 bottom-0 top-auto m-0 w-full sm:inset-0 sm:m-auto sm:h-fit"
          : "fixed inset-0 m-auto h-fit"
      } ${widthClassName}`}
    >
      <div
        data-state={state}
        style={{
          transitionDuration: `${state === "open" ? ENTER_MS : EXIT_MS}ms`,
        }}
        className={`origin-bottom transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=closed]:translate-y-6 data-[state=closed]:opacity-0 data-[state=open]:translate-y-0 data-[state=open]:opacity-100 sm:origin-center sm:data-[state=closed]:translate-y-2 sm:data-[state=closed]:scale-[0.98] sm:data-[state=open]:scale-100 ${panelClassName}`}
      >
        <ModalCloseContext.Provider value={{ requestClose }}>
          {children}
        </ModalCloseContext.Provider>
      </div>
    </dialog>
  );
}
