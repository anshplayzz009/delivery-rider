import {jobs} from './data.js';
export const key='delivery-rider-v1';
export function fresh(){return {version:1,player:{x:-13,z:-9,a:0},bike:{x:-11,z:-9,a:0},riding:false,coins:20,rep:0,trust:{},choices:{},upgrades:[false,false,false],color:'#d65c3b',active:null,completed:{},time:16.5,weather:'Clear',settings:{quality:'Medium',music:0,fx:65,amb:35},waypoint:null};}
export function load(){try{const s=JSON.parse(localStorage.getItem(key));if(s?.version!==1||!s.player||!s.bike||!s.settings||!s.completed||!s.trust||!s.upgrades||!Number.isFinite(s.player.x)||!Number.isFinite(s.coins)||s.active&&!jobs[s.active.id])return null;return s;}catch{return null;}}
export function save(s){try{localStorage.setItem(key,JSON.stringify(s));return true;}catch{return false;}}
export function reset(){try{localStorage.removeItem(key);}catch{}}
