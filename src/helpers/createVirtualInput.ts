export const createVirtualInput = (
  multiple: boolean = false,
): HTMLInputElement => {
  const input = document.createElement("input");
  const mount = document.querySelector("#temp-elements");

  input.type = "file";
  input.multiple = multiple;
  mount?.appendChild(input);

  return input;
};
