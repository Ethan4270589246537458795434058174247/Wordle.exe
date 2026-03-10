// Wordle.EXE - standard 5x6 version (difficulty removed)

// base dictionary (5-letter words)
const WORD_BANK = [
  'APPLE','BRAVE','CRANE','DANCE','EAGLE','FRAME','GHOST','HASTY','INPUT','JAZZY',
  'KNIFE','LUNCH','MAGIC','NOBLE','OCEAN','PLANT','QUERY','RIVER','SHARP','TOAST',
  'ULTRA','VIVID','WHALE','XENON','YOUTH','ZEBRA','CANDY','BLINK','FORGE','SWEET',
  'MIGHT','PRIDE','SCOPE','TRUST','VOUCH','WORRY','YIELD','ZESTY','CRISP','FROST',
  'GRAIN','HUMOR','IDEAL','JUDGE','KNOCK','LIGHT','MUSIC','NIGHT','OFFER','POWER',
  'QUICK','ROAST','SOUND','TABLE','UNITE','VOICE','WORLD','XEROX','YACHT','ZONAL',
  'ALERT','BLOOM','CHART','DELTA','EXTRA','FLEET','GRACE','HAPPY','ISSUE','JOLLY',
  'KARMA','LEMON','MONEY','NURSE','OASIS','PILOT','QUILT','RANGE','SUGAR','TIGER',
  'UNITY','VIRUS','WAGON','XENIA','YUMMY','ZAPPY','BERRY','CLOUD','DRIVE','ELITE',
  'FAVOR','GIANT','HONEY','IRONY','JUMBO','KINGS','LAYER','PIZZA','SNAKE','TOWER',
  'USUAL','VOTER','WORST','ABOUT','ABOVE','ABUSE','ACTOR','ACUTE','ADAPT','ADMIT',
  'ADULT','AGENT','AGILE','ALARM','ALBUM','ALIEN','ALIGN','ALIVE','ALLOW','ALONG',
  'ALTER','AMONG','ANGEL','ANGER','ANGLE','ANKLE','ANNEX','ANNOY','BASIS','BATCH',
  'BEGAN','BEGIN','BEING','BELLY','BELOW','BENCH','BLACK','BLADE','BLAME','BLANK',
  'BLEND','BLOCK','BLOOD','BOARD','BOOST','BOUND','BOXER','BRAND','BRICK','BRIEF',
  'BRISK','BROAD','BROKE','BROWN','BRUSH','BUDDY','BUILD','CABLE','CANOE','CARRY',
  'CATCH','CHALK','CHASE','CHEAP','CHECK','CHEST','CHIEF','CHILI','CHILL','CHOOSE',
  'CIVIL','CLAIM','CLASS','CLEAN','CLEAR','CLICK','CLOCK','CLOSE','COACH','COAST',
  'COINS','COLOR','COMET','COMIC','CORAL','COUCH','COVET','CRAFT','CREAM','CROWN',
  'CYCLE','DATED','DEATH','DEBUT','DECAY','DEPTH','DERBY','DINER','DIRTY','DISCO',
  'DIVER','DIZZY','EAGER','EARLY','EARTH','EASEL','EATEN','EERIE','ELATE','ELBOW',
  'ELDER','EMPTY','ENEMY','ENJOY','ENTER','ENTRY','EQUAL','ERROR','EVENT','EVERY',
  'EXACT','EXALT','EXIST','FAINT','FAIRY','FANCY','FATAL','FEAST','FEVER','FIBER',
  'FIELD','FIFTH','FINAL','FLAME','FLESH','FLICK','FLOUR','FOCUS','FORTH','FOUND',
  'FRESH','FRONT','FRUIT','FUDGE','GAMER','GAMES','GAUGE','GENRE','GIVER','GLASS',
  'GLOBE','GLOOM','GLOVE','GRAND','GRASS','GREAT','GREET','GRIEF','GROOM','GUEST',
  'GUIDE','HABIT','HAIRY','HARSH','HATCH','HAZEL','HEARD','HEART','HEAVY','HELLO',
  'HORSE','HOTEL','HUMAN','IMAGE','IMPLY','INDEX','INNER','JELLY','JERKY','JOINT',
  'JOKER','JUICE','KELLY','KNACK','LABEL','LADEN','LATER','LAUGH','LEARN','LEAST',
  'LEVEL','LIMIT','LINEN','LIONS','LIVER','LODGE','LOGIC','LOOSE','LUCKY','LUMEN',
  'MAJOR','MAKER','MANGO','MARCH','MARRY','MATCH','MAYOR','MEDIA','METAL','MINOR',
  'MODEL','MOUSE','MOVIE','MURAL','MUTED','NATAL','NAVAL','NERVE','NEVER','NICER',
  'NINJA','NOMAD','NOISE','NORTH','NOVEL','OCCUR','OFTEN','OLDEN','OMEGA','ONSET',
  'OPERA','ORBIT','ORDER','ORGAN','OZONE','PANEL','PAPER','PARTY','PASTE','PATCH',
  'PEACH','PEARL','PERIL','PERKY','PHONE','PHOTO','PIANO','PIXEL','PLACE','PLATE',
  'PLEAD','POINT','PRIME','PRINT','PROUD','PROVE','PURSE','QUEEN','QUIET','QUILL',
  'QUOTE','RADIO','RANCH','RAPID','READY','REALM','REBEL','RELAX','REMIX','REPLY',
  'RESET','ROBOT','ROCKS','RODEO','ROOFS','ROYAL','RUSTY','SADLY','SAINT','SALAD',
  'SALON','SATIN','SAUCE','SAVER','SCARY','SCENE','SCORE','SENSE','SERUM','SERVE',
  'SEVEN','SHADE','SHAFT','SHEEP','SHEET','SHELF','SHIFT','SHINE','SHIRT','SHOCK',
  'SHORE','SHORT','SHOUT','SHRED','SIGHT','SIGNS','SILLY','SILKY','SKILL','SKIRT',
  'SLICE','SLICK','SLIDE','SLOPE','SMART','SMILE','SMOKE','SOLAR','SOLID','SONIC',
  'SOULS','SOUTH','SPACE','SPARK','SPEAK','SPEED','SPELL','SPICE','SPILL','SPINE',
  'SPITE','SPLIT','SPOON','SPORT','SPRAY','STACK','STAGE','STAIN','STAMP','STAND',
  'STARE','START','STATE','STEAM','STEEL','STEER','STILL','STING','STOCK','STOLE',
  'STORM','STORY','STOVE','STRAY','STRIP','STONE','STORE','STUDY','STUCK','STYLE',
  'SUITE','SUNNY','SUPER','SWING','SYNTH','TACIT','TASTE','TEACH','TEARS','TECH',
  'TEMPO','THANK','THEME','THICK','THIEF','THING','THINK','THIRD','THOSE','THORN',
  'THROW','TITLE','TOKEN','TRACE','TRACK','TRAIL','TRAIN','TRAIT','TREND','TRIAL',
  'TRICK','TRIM','TRUCK','TRULY','TRUNK','TUNER','TWICE','TWIST','UNDER','USAGE',
  'URBAN','USHER','VAGUE','VAULT','VENUE','VERSE','VOCAL','VOGUE','VOWEL','WAGER',
  'WASTE','WATCH','WATER','WEARY','WEIGH','WHEEL','WHERE','WHICH','WHILE','WHITE',
  'WHOLE','WIELD','WINGS','WISER','WITCH','WORTH','WOULD','WRIST','WRITE','WRONG',
  'XERIC','YARDS','YEARN','YEAST','YOUNG','ABACK','ABATE','ACORN','ADORE','AGLOW',
  'ALGAE','AMPLE','ARENA','ARGUE','AROMA','ASSET','ATLAS','AUDIO','AVOID','AWAKE',
  'AXIOM','BASIC','BLAZE','BRASH','BRIDE','BROOK','BUDGE','CABAL','CAIRN','CANAL',
  'CARNY','CHUTE','CIRCA','CLASP','CLEAT','CLOVE','COLON','COSMO','COVEN','COWER',
  'DEFER','DEITY','DEMUR','DENSE','DINGO','DODGE','DROLL','DRUID','DWARF','EPOCH',
  'EPOXY','EQUIP','ETHER','EVOKE','EXCEL','FABLE','FERAL','FLOCK','FLUTE','FORAY',
  'GAMMA','GAMUT','GAUZE','GLADE','GLOAT','GROVE','HAVEN','HEDGE','HEAPY','HUMUS',
  'IDYLL','IMBUE','INLET','IVORY','JAUNT','JELLO','JINXY','JOUST','KAYAK','KIOSK'
];

const DEFAULT_WORD_LENGTH = 5;
const DEFAULT_MAX_ATTEMPTS = 6;
// The game always uses the base 5‑letter word bank. All multi‑mode/difficulty
// code has been removed to keep the experience simple and predictable.

// Convenience helper used elsewhere; previously we looked up from WORD_BANKS
// but now we just reference WORD_BANK directly when needed.
function getWordBank() {
  return WORD_BANK;
}
_startNewGame()
  this._createBoard();
  this.currentRow=0;
  this.currentGuess='';
  this.finished=false;
  this._clearBoard();
  this._clearKeyboard();
  this.wordBank = WORD_BANK[this.wordLength] || [];
  this.target = randomItem(this.wordBank);
  this._saveGame();
  this._showMessage('');
// Utility functions -------------------------------------------------------
function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}
function normalize(word) {
  return word.trim().toUpperCase();
}
// Storage keys for game state and stats; these are separate so that stats persist
const STORAGE_KEYS = {
  GAME: 'wordle_state',
  STATS: 'wordle_stats'
};
// Main Game Class -------------------------------------------------------
class WordleGame {
  constructor({boardEl, keyboardEl, messageEl, statsEl}) {
    this.boardEl = boardEl;
    this.keyboardEl = keyboardEl;
    this.messageEl = messageEl;
    this.statsEl = statsEl;

    // fixed configuration—always 5 letters and 6 tries
    this.wordLength = DEFAULT_WORD_LENGTH;
    this.maxAttempts = DEFAULT_MAX_ATTEMPTS;
    this.wordBank = getWordBank();

    this.cells = [];
    this.keyButtons = {};

    this.currentRow = 0;
    this.currentGuess = '';
    this.target = '';
    this.finished = false;

    this.stats = { played: 0, wins: 0, currentStreak: 0, maxStreak: 0 };

    this._onPhysicalKey = this._onPhysicalKey.bind(this);
  }
// Initializes the game by creating the board and keyboard, loading stats and game state, and attaching event listeners.
  init() {
    this._createBoard();
    this._createKeyboard();
    this._loadStats();
    this._loadGame();
    this._attachListeners();
  }
// Dynamically creates the game board based on the configured word length and max attempts; initializes cell elements for later updates.
  _createBoard() {
    this.boardEl.innerHTML = '';
    for (let r = 0; r < this.maxAttempts; r++) {
      const row = document.createElement('div');
      row.className = 'board-row';
      row.style.gridTemplateColumns = `repeat(${this.wordLength}, minmax(0, 1fr))`;
      this.cells[r] = [];
      for (let c = 0; c < this.wordLength; c++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.setAttribute('data-row', r);
        cell.setAttribute('data-col', c);
        row.appendChild(cell);
        this.cells[r][c] = cell;
      }
      this.boardEl.appendChild(row);
    }
  }
// Dynamically creates the on-screen keyboard based on a standard QWERTY layout; attaches click listeners to each key to handle input.
  _createKeyboard() {
    const rows = ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
    this.keyboardEl.innerHTML = '';
    rows.forEach((letters,ri)=>{
      const row = document.createElement('div');
      row.className='keyboard-row';
      for(let ch of letters){
        const btn=document.createElement('button');
        btn.className='key';
        btn.textContent=ch;
        btn.dataset.letter=ch;
        btn.addEventListener('click',()=>this._onScreenKey(ch));
        row.appendChild(btn);
        this.keyButtons[ch]=btn;
      }
      if(ri===2){
        const enter=document.createElement('button');
        enter.className='key special';
        enter.textContent='Enter';
        enter.addEventListener('click',()=>this._submitGuess());
        row.appendChild(enter);
        const back=document.createElement('button');
        back.className='key special';
        back.textContent='⌫';
        back.addEventListener('click',()=>this._deleteLetter());
        row.appendChild(back);
      }
      this.keyboardEl.appendChild(row);
    });
  }
// Attaches event listeners for physical keyboard input; maps keys to game actions.
  _attachListeners(){
    document.addEventListener('keydown',this._onPhysicalKey);
  }

  }
// Loads the game state from localStorage; if no valid state is found, starts a new game. If a state is found, it restores the board, guesses, and progress accordingly.
  _loadGame() 
    const data = localStorage.getItem(STORAGE_KEYS.GAME);
    if (!data) {
      this._startNewGame();
      return;
    }
    try {
      const state = JSON.parse(data);
      // previous state may have stored custom lengths; ignore and always use
      // defaults.
      this._createBoard();
// restore guesses and progress
      this.target = state.target;
      this.currentRow = state.currentRow;
      this.finished = state.finished;
      state.guesses.forEach((guess, r) => {
        const result = this._evaluateGuess(guess);
        this._renderRow(r, guess, result);
        this._updateKeyboardColors(guess, result);
      });
      if (this.finished) {
        this._showMessage(state.won ? 'You win!' : 'Game over');
      }
    } catch (e) {
      console.warn('failed to restore game', e);
      this._startNewGame();
    }
  
// Saves the current game state (target word, guesses, progress) to localStorage for persistence across sessions.
  _saveGame() 
    const guesses = [];
    for (let r = 0; r < this.currentRow; r++) {
      let word = '';
      for (let c = 0; c < this.wordLength; c++) {
        word += this.cells[r][c].textContent;
      }
      guesses.push(word);
    }
    const state = {
      target: this.target,
      currentRow: this.currentRow,
      finished: this.finished,
      won: this.finished && guesses[guesses.length-1] === this.target,
      guesses
    };
    // no need to store length/attempts now
    localStorage.setItem(STORAGE_KEYS.GAME, JSON.stringify(state));
  
// Loads stats from localStorage into the stats object and updates the display.
  _loadStats() 
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (raw) {
      Object.assign(this.stats, JSON.parse(raw));
    }
    this._updateStatsDisplay();
  
// Saves the current stats object to localStorage.
  _saveStats() 
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(this.stats));
  
// Updates stats after a game ends; increments played/wins and updates streaks, then saves and refreshes the display.
  _updateStats(win) 
    this.stats.played++;
    if (win) {
      this.stats.wins++;
      this.stats.currentStreak++;
      this.stats.maxStreak = Math.max(this.stats.maxStreak, this.stats.currentStreak);
    } else {
      this.stats.currentStreak = 0;
    }
    this._saveStats();
    this._updateStatsDisplay();
  
// Handles physical keyboard input; maps Enter/Backspace to submit/delete and letters to add.
  _onPhysicalKey(e) 
    if (this.finished) return;
    if (e.key === 'Enter') {
      this._submitGuess();
      e.preventDefault();
      return;
    }
    if (e.key === 'Backspace') {
      this._deleteLetter();
      e.preventDefault();
      return;
    }
    const ch = e.key.toUpperCase();
    if (/^[A-Z]$/.test(ch)) {
      this._addLetter(ch);
      e.preventDefault();
    }
  
// Handles on-screen keyboard clicks; maps them to the same actions as physical keys.
  _onScreenKey(letter) 
    if (this.finished) return;
    if (letter === 'Enter') return this._submitGuess();
    if (letter === '⌫') return this._deleteLetter();
    this._addLetter(letter);
  
// Adds a letter to the current guess and updates the corresponding cell on the board.
  _addLetter(letter) 
    if (this.currentGuess.length >= this.wordLength) return;
    this.currentGuess += letter;
    if (this.cells[this.currentRow][this.currentGuess.length - 1]) this.cells[this.currentRow][this.currentGuess.length - 1].textContent = letter;
  
// Deletes the last letter from the current guess and updates the corresponding cell on the board.
  _deleteLetter() 
    if (this.currentGuess.length === 0) return;
    const idx = this.currentGuess.length - 1;
    this.currentGuess = this.currentGuess.slice(0, idx);
    const cell = this.cells[this.currentRow][idx];
    if (this.cells[this.currentRow][this.currentGuess.length - 1]) this.cells[this.currentRow][this.currentGuess.length - 1].textContent = '';
  
// Validates and submits the current guess, then updates the board, keyboard, and game state accordingly.
  _submitGuess() 
    if (this.currentGuess.length !== this.wordLength) {
      this._showMessage('Not enough letters');
      return;
    }
    if (!this.wordBank.includes(this.currentGuess)) {
      this._showMessage('Word not in list');
      return;
    }
    this._renderRow(this.currentRow, this.currentGuess, this._evaluateGuess(this.currentGuess));
    this._updateKeyboardColors(this.currentGuess, this._evaluateGuess(this.currentGuess));
    const win = (this._evaluateGuess(this.currentGuess)).every(r => r === 'correct');
    if (win) {
      this._showMessage('You win!');
      this.finished = true;
      this._updateStats(true);
    } else {
      this.currentRow++;
      if (this.currentRow >= this.maxAttempts) {
        this._showMessage(`Game over, answer was ${this.target}`);
        this.finished = true;
        this._updateStats(false);
      } else {
        this._showMessage('');
      }
    }
    this.currentGuess = '';
    this._saveGame();
  
// Evaluates a guess against the target word and returns an array of 'correct'/'present'/'absent' for each letter.
  _evaluateGuess(guess) 
    const result = Array(this.wordLength).fill('absent');
    const tgt = this.target;
    const counts = {};
    for (let i = 0; i < this.wordLength; i++) {
      if (guess[i] !== tgt[i]) {
        counts[tgt[i]] = (counts[tgt[i]] || 0) + 1;
      }
    }
    for (let i = 0; i < this.wordLength; i++) {
      if (guess[i] === tgt[i]) (this._evaluateGuess(this.currentGuess))[i] = 'correct';
    }
    for (let i = 0; i < this.wordLength; i++) {
      if ((this._evaluateGuess(this.currentGuess))[i] !== 'correct') {
        const ch = guess[i];
        if (counts[ch] > 0) {
          (this._evaluateGuess(this.currentGuess))[i] = 'present';
          counts[ch]--;
        }
      }
    }
    return this._evaluateGuess(this.currentGuess);
  

  _renderRow(row, guess, this._evaluateGuess(this.currentGuess)) 
    for (let i = 0; i < this.wordLength; i++) {
      const cell = this.cells[row][i];
      cell.textContent = guess[i];
      cell.classList.remove('correct', 'present', 'absent');
      cell.classList.add((this._evaluateGuess(this.currentGuess))[i]);
    }
  

  _updateKeyboardColors(guess, this._evaluateGuess(this.currentGuess)) 
    for (let i = 0; i < this.wordLength; i++) {
      const ch = guess[i];
      const status = (this._evaluateGuess(this.currentGuess))[i];
      const btn = this.keyButtons[ch];
      if (!btn) continue;
      const prev = btn.dataset.status;
      if (prev === 'correct') continue;
      if (prev === 'present' && status === 'absent') continue;
      btn.dataset.status = status;
      btn.classList.remove('correct','present','absent');
      btn.classList.add(status);
    }
  

  _clearBoard() 
    for (let r = 0; r < this.maxAttempts; r++) {
      for (let c = 0; c < this.wordLength; c++) {
        const cell = this.cells[r][c];
        cell.textContent = '';
        cell.classList.remove('correct','present','absent');
      }
    }
  

  _clearKeyboard() 
    Object.values(this.keyButtons).forEach(btn => {
      btn.dataset.status = '';
      btn.classList.remove('correct','present','absent');
    });
  

  _showMessage(msg) 
    this.messageEl.textContent = msg;
  

  _updateStatsDisplay() 
    if (!this.statsEl) return;
    this.statsEl.textContent = `Played: ${this.stats.played}  Wins: ${this.stats.wins}  Streak: ${this.stats.currentStreak}`;
  


// Bootstrap ----------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  const game = new WordleGame({
    boardEl: document.getElementById('board'),
    keyboardEl: document.getElementById('keyboard'),
    messageEl: document.getElementById('feedback'),
    statsEl: document.getElementById('stats')
  });
  game.init();


  const restartBtn = document.getElementById('restart');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      game._startNewGame();
      restartBtn.blur();
    });
  }
});
