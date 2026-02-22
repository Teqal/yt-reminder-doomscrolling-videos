document.addEventListener("keydown", (event) => {
  const keyName = event.key;

  if (
    keyName === "ArrowRight" ||
    keyName === "ArrowLeft" ||
    keyName === "ArrowUp" ||
    keyName === "ArrowDown"
  ) {
    event.preventDefault();
    alert("Stop dooming through videos!");
  }
});
