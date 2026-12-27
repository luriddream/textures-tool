import { createVirtualInput } from "../helpers/createVirtualInput";
import { acceptedTypes } from "../helpers/format";
import { useStore } from "../store";

export const addImage = (): void => {
  const handleFileUpload = (event: Event): void => {
    const input = event.target as HTMLInputElement;

    for (const file of Array.from(input.files ?? [])) {
      processFile(file);
    }

    input.remove();
  };

  const input = createVirtualInput(true);
  input.accept = acceptedTypes.join(",");
  input.onchange = handleFileUpload;
  input.click();
};

export const fileDropped = (event: DragEvent): void => {
  const droppedFiles = event?.dataTransfer?.files ?? [];

  for (const file of [...droppedFiles]) {
    processFile(file);
  }
};

const processFile = (file: File): void => {
  // TODO: Better file validation
  if (acceptedTypes.findIndex((type) => type === file.type) === -1) {
    window.alert(`${file.name} format is not supported!`);
    return;
  }

  const store = useStore();
  const reader = new FileReader();

  reader.onload = (): void => {
    try {
      const data = String(reader.result);
      const img = new Image();

      img.onload = (): void => {
        store.addImage({
          name: file.name ?? "image",
          width: img.naturalWidth,
          height: img.naturalHeight,
          data,
        });
      };

      img.onerror = (): void => {
        window.alert(`Error decoding image: ${file.name}`);
      };

      img.src = data;
    } catch {
      window.alert(`Error decoding image: ${file.name}`);
    }
  };

  reader.onerror = (): void => {
    window.alert(`Error reading file: ${file.name}`);
  };

  reader.readAsDataURL(file);
};
