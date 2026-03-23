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
  ,'TRAIN','TRAIT','TREND','TRIAL','TRICK','TRIM','TRUCK','TRULY','TRUST',
  'TRUNK','TUNER','TWICE','TWIST','UNDER','USAGE','URBAN','USHER','VAGUE','VAULT',
  'VENUE','VERSE','VOCAL','VOGUE','VOTER','VOUCH','VOWEL','WAGER','WASTE','WATCH',
  'WATER','WEARY','WEIGH','WHEEL','WHERE','WHICH','WHILE','WHITE','WHOLE','WIELD',
  'WINGS','WISER','WITCH','WORTH','WOULD','WRIST','WRITE','WRONG','XENON','XERIC',
  'YARDS','YEARN','YEAST','YOUNG','YOUTH','ZAPPY','ZEBRA','ZESTY','ZONAL'
 ,'ABATE','ACORN','ADORE','AGLOW','ALGAE','AMPLE','ARENA','ARGUE','AROMA',
  'ASSET','ATLAS','AUDIO','AVOID','AWAKE','AXIOM','BASIC','BLAZE','BLOOM','BRASH',
  'BRIDE','BROOK','BUDGE','CABAL','CABLE','CAIRN','CANAL','CARNY','CHUTE','CIRCA',
  'CLASP','CLEAT','CLOVE','COLON','COSMO','COVEN','COWER','DEFER','DEITY','DEMUR',
  'DENSE','DINGO','DODGE','DROLL','DRUID','DWARF','EPOCH','EPOXY','EQUIP','ETHER',
  'EVOKE','EXCEL','FABLE','FANCY','FERAL','FLOCK','FLUTE','FORAY','GAMMA','GAMUT',
  'GAUZE','GLADE','GLOAT','GROVE','HAVEN','HEDGE','HEAPY','HUMUS','IDYLL','IMBUE',
  'INLET','IVORY','JAUNT','JELLO','JINXY','JOUST','KAYAK','KIOSK','KNOCK'
];

// Utility helpers --------------------------------------------------------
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
        let feedback = "";
        for (let i = 0; i < guess.length; i++) {
            if (guess[i] === targetWord[i]) {
                feedback += "🟩"; // Correct letter and position
            } else if (targetWord.includes(guess[i])) {
                feedback += "🟨"; // Correct letter but wrong position
            } else {            feedback += "⬜"; // Incorrect letter        }     }
        alert(`Attempt ${attempts}: ${feedback}`);
    }
    guessInput.value = "";
}

function resetGame() {
    attempts = 0;
    // Optionally, you can select a new target word here
    // targetWord = wordList[Math.floor(Math.random() * wordList.length)];
}  
    const guessInput = document.getElementById("guess");
    guessInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            checkGuess();
        }
    });
    }
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});
{const guessInput = document.getElementById("guess");
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});