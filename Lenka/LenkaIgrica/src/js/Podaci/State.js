import { Player } from "../Player";

// let player = new Player();

let lastKey;
let keys;

let backgroundImage;
let game;
let firstPlay = true;
let currentLevel = 1;

let dosaoDoCrkve = false;
let dosaoDoCrkveIsSet = false;

let dosaoDoKraja = false;
let dosaoDoKrajaIsSet = false;

let  playerCounter = 0;
let dosaoDoCrkveCounter = 0;
let dosaoDoKrajaCounter = 0;
let dolePritisnuto = false;

export const state = {
  scrollOffset: 0,
  dosaoDoCrkve: false,
  dosaoDoCrkveIsSet: false,
  dosaoDoCrkveCounter: 0,
  dosaoDoZokija: false,
  dosaoDoZokijaIsSet: false,
  dosaoDoZokijaCounter: 0,
  dosaoDoMihajla: false,
  dosaoDoMihajlaIsSet: false,
  dosaoDoMihajlaCounter: 0,
  firstPlay: true,
  kuce: [],
  hedgehoges: [],
  kosnice: [],
  trees: [],
  traktori: [],
  platforms: [],
  fireFlowers: [],
  goombas: [],
  popovi: [],
  zvoni: [],
  zoranIBilja: {},
  mihajlo: {},
  pozadine: [],
  vepar: {},
  veparKojiStoji: {},
  kum: {},
  kuma: {},
  babaJasa:{},
  decurlija: {},

  dosaoDoKraja: false,
  dosaoDoKrajaIsSet: false,
  dosaoDoKrajaCounter: 0,
  player: {},
  kalina: {},
  keys: {},
  lastKey:'',
  game: {},
  backgroundImage: {},
  platformImage: {},
  platformSmallTallImage: {},
  blockTriImage: {},
  platformSmallImage: {},
  blockImage: {},
  lgPlatformImage: {},
  playerCounter: 0,
  counter: 0,
  hitSide: false,
  hitKalina: false,
  animating : false,
  currentLevel: 1,
  lastPlayerX: 0,
  lastPlayerY: 0,
  playerDied: false,
  // other shared values if you like
};

export const stateFinalBoss = {
  animating: false,
  pozadine: [],
  platforms: [],
  fireFlowers: [],
  scrollOffset: 0,
  keys: {},
  krmak: {},
  veparJeGotov: false,
  sofija: {},
  milica: {},
  mihajlo: {},
  brojacGotovogVepra: 0,
  currentLevel: 2,
}

export const statePodrum = {
    animating: false,
    platforms: [],
    kobasice: [],
    pozadine: [],
    fireFlowers: [],
    currentLevel: 3,
    firstTime: true,
    
}

export const stateDnevnaSoba = {
    animating: false,
    platforms: [],
    pozadine: [],
    fireFlowers: [],
    dnevnaSobaOsobe: [],
    dnevnaCounter:0,
    currentLevel: 4,
    firstTime: true,
    helpVar:false,
    visitedDnevna: false,
    
}

export function resetState() {
  state.scrollOffset = 0
  state.dosaoDoCrkve = false
  state.dosaoDoCrkveIsSet = false
  state.dosaoDoCrkveCounter = 0
  state.brojacMekatanja = 0
  state.firstPlay = true
  state.kuce = []
  state.hedgehoges = []
  state.kosnice = []
  state.trees = []
  state.traktori = []
  state.platforms = []
  state.fireFlowers = []
  state.goombas = []
  state.popovi = []
  state.zvoni = []
  state.milorad = {}
  state.pozadine = []
  state.vepar = {}
  state.veparKojiStoji = {}
  state.kum = {}
  state.kuma = {}
  state.decurlija = {}

  state.dosaoDoKraja = false,
  state.dosaoDoKrajaIsSet = false,
  state.dosaoDoKrajaCounter = 0,
  
  state.keys = {}
  state.lastKey = ''
  state.game = {}
  state.backgroundImage = {}
  state.platformImage = {}
  state.platformSmallTallImage = {}
  state.blockTriImage = {}
  state.platformSmallImage = {}
  state.blockImage = {}
  state.lgPlatformImage = {}
  state.playerCounter = 0
  state.counter = 0
  state.hitSide = false
  state.animating = false
}