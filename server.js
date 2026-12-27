const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const players = new Map();
const rounds = [];
const ADMIN_KEY = process.env.ADMIN_KEY || "change-this-admin-key";

app.post("/api/login", (req,res) => {
  const name = String(req.body.name || "").trim().slice(0,18);
  if (!name) return res.status(400).json({error:"Enter a player name"});
  if (!players.has(name)) players.set(name,{name,coins:1000,history:[]});
  res.json(players.get(name));
});
app.get("/api/player/:name", (req,res) => {
  const p=players.get(String(req.params.name).slice(0,18));
  if(!p) return res.status(404).json({error:"Player not found"});
  res.json(p);
});
app.post("/api/round", (req,res) => {
  const name=String(req.body.name||"").slice(0,18);
  const bet=Number(req.body.bet);
  const p=players.get(name);
  if(!p) return res.status(401).json({error:"Login first"});
  if(!Number.isInteger(bet)||bet<10||bet>200||bet>p.coins)
    return res.status(400).json({error:"Bet must be 10–200 virtual coins and within balance"});
  p.coins-=bet;
  // Demo-only round outcome. Never use client-side randomness for a real competitive game.
  const crash=Number((1.2+Math.random()*5.8).toFixed(2));
  const round={id:Date.now(),name,bet,crash,at:new Date().toISOString()};
  rounds.unshift(round); if(rounds.length>100) rounds.pop();
  p.history.unshift({crash,bet,at:round.at}); if(p.history.length>20)p.history.pop();
  res.json({roundId:round.id,crash,player:p});
});
app.post("/api/collect", (req,res) => {
  const name=String(req.body.name||"").slice(0,18);
  const p=players.get(name); const bet=Number(req.body.bet); const mult=Number(req.body.mult);
  if(!p) return res.status(401).json({error:"Login first"});
  if(!Number.isInteger(bet)||bet<10||bet>200||!Number.isFinite(mult)||mult<1||mult>20)
    return res.status(400).json({error:"Invalid demo collect request"});
  const payout=Math.floor(bet*mult);
  p.coins+=payout;
  res.json({payout,player:p});
});
app.get("/api/admin/overview", (req,res) => {
  if(req.headers["x-admin-key"]!==ADMIN_KEY) return res.status(403).json({error:"Admin key required"});
  res.json({playerCount:players.size,roundCount:rounds.length,players:[...players.values()],rounds});
});
app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`SkyCoins demo running on http://localhost:${port}`));
