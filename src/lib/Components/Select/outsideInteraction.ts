export function closeOptionsOnOutsideInteraction(container: HTMLElement): () => void {
    const handleInteraction = (event: Event) => {
        if (event.target instanceof Node && !container.contains(event.target)) {
            container.querySelector(".ContentBoxOptions")?.classList.remove("opened");
        }
    };

    const document = container.ownerDocument;
    document.addEventListener("click", handleInteraction, true);
    document.addEventListener("focusin", handleInteraction, true);

    return () => {
        document.removeEventListener("click", handleInteraction, true);
        document.removeEventListener("focusin", handleInteraction, true);
    };
}
