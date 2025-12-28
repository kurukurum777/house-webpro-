let houseList = [
  { id: 1, place: "風呂場", reason: "近所に隣接する丸見え窓,バスタブが古い,バスタブの排水溝占めていないと下水臭い" },
  { id: 2, place: "トイレ", reason: "外の声が丸聞こえ、窓を開けると住民と目が合う場合がある、古い" }
];

function getAll() {
  return houseList;
}

function getById(id) {
  return houseList.find(h => h.id === id);
}

function add(place, reason) {
  const newItem = {
    id: Date.now(),
    place,
    reason
  };
  houseList.push(newItem);
  return newItem;
}

function update(id, place, reason) {
  const item = getById(id);
  if (!item) return null;
  item.place = place;
  item.reason = reason;
  return item;
}

function remove(id) {
  houseList = houseList.filter(h => h.id !== id);
}

module.exports = { getAll, getById, add, update, remove };
