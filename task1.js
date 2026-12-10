const notify = (msg) => {
  if (typeof globalThis.alert === "function") {
    globalThis.alert(msg);
  } else {
    console.log(`[alert]: ${msg}`);
  }
};
let partyItem;
partyItem = "Гирлянда";
console.log("Начальное значение:", partyItem);
notify(`Начальное значение: ${partyItem}`);
partyItem = "Плейлист";
console.log("Новое значение:", partyItem);
notify(`Новое значение: ${partyItem}`);
