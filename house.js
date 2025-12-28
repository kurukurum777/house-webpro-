"use strict";

const express = require("express");
const app = express();
const PORT = 8082;

let houseList = [
  { id: 1, place: "キッチン", reason: "近所に隣接する丸見え窓,バスタブが古い,バスタブの排水溝占めていないと下水臭い" },
  { id: 2, place: "風呂場", reason: "外の声が丸聞こえ、窓を開けると住民と目が合う場合がある、古い" }
];

app.use(express.json());
app.use(express.static(__dirname));

// 一覧
app.get("/api/house", (req, res) => {
  res.json(houseList);
});

// 詳細
app.get("/api/house/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = houseList.find(h => h.id === id);
  res.json(item);
});

// 追加
app.post("/api/house", (req, res) => {
  const newItem = {
    id: houseList.length + 1,
    place: req.body.place,
    reason: req.body.reason
  };
  houseList.push(newItem);
  res.json(newItem);
});

// 編集
app.put("/api/house/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = houseList.find(h => h.id === id);
  if (!item) {
    res.status(404).json({ error: "not found" });
    return;
  }
  item.place = req.body.place;
  item.reason = req.body.reason;
  res.json(item);
});

// 削除
app.delete("/api/house/:id", (req, res) => {
  const id = Number(req.params.id);
  houseList = houseList.filter(h => h.id !== id);
  res.json({ message: "deleted" });
});

// トップページ
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
  console.log(`サーバー起動 http://localhost:${PORT}`);
});
