const COSTS = {
  common: {
    shiny: [0, 120, 240, 400, 600, 840, 1120, 1440, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700],
    glowy: [0, 0, 20, 0, 0, 100, 0, 0, 200, 0, 0, 400, 0, 0, 600, 0, 0, 600],
    starry: []
  },
  epic: {
    shiny: [0, 120, 240, 400, 600, 840, 1120, 1440, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 3100, 3200, 3300, 3400, 3500, 3600],
    glowy: [0, 0, 20, 0, 0, 100, 0, 0, 200, 0, 0, 400, 0, 0, 600, 0, 0, 600, 0, 0, 600, 0, 0, 600, 0, 0, 600],
    starry: [0, 0, 0, 0, 0, 0, 0, 0, 10, 0, 0, 20, 0, 0, 30, 0, 0, 50, 0, 0, 100, 0, 0, 120, 0, 0, 150]
  },
  legendary: {
    shiny: [0, 120, 240, 400, 600, 840, 1120, 1440, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 4100, 4200],
    glowy: [0, 0, 20, 0, 0, 50, 0, 0, 100, 0, 0, 250, 0, 0, 450, 0, 0, 600, 0, 0, 650, 0, 0, 700, 0, 0, 730, 0, 0, 760, 0, 0, 790],
    starry: [0, 0, 0, 0, 0, 0, 0, 0, 10, 0, 0, 15, 0, 0, 30, 0, 0, 50, 0, 0, 90, 0, 0, 110, 0, 0, 125, 0, 0, 135, 0, 0, 140]
  }
};

const EQUIPMENT = [
  {
    hero: 'Barbarian King',
    gear: [
      ['Barbarian Puppet', 'Barbarian_Puppet.png', 'common'],
      ['Rage Vial', 'Rage_Vial.png', 'common'],
      ['Earthquake Boots', 'Earthquake_Boots.png', 'common'],
      ['Vampstache', 'Vampstache.png', 'common'],
      ['Giant Gauntlet', 'Giant_Gauntlet.png', 'epic'],
      ['Spiky Ball', 'Spiky_Ball.png', 'epic'],
      ['Snake Bracelet', 'Snake_Bracelet.png', 'epic'],
      ['Stick Horse', 'Stick_Horse.png', 'epic'],
      ['Blizzard Axe', 'Blizzard_Axe.png', 'legendary']
    ]
  },
  {
    hero: 'Archer Queen',
    gear: [
      ['Archer Puppet', 'Archer_Puppet.png', 'common'],
      ['Invisibility Vial', 'Invisibility_Vial.png', 'common'],
      ['Giant Arrow', 'Giant_Arrow.png', 'common'],
      ['Healer Puppet', 'Healer_Puppet.png', 'common'],
      ['Frozen Arrow', 'Frozen_Arrow.png', 'epic'],
      ['Magic Mirror', 'Magic_Mirror.png', 'epic'],
      ['Action Figure', 'Action_Figure.png', 'epic'],
      ['Monolith Arrow', 'Monolith_Arrow.png', 'epic']
    ]
  },
  {
    hero: 'Grand Warden',
    gear: [
      ['Eternal Tome', 'Eternal_Tome.png', 'common'],
      ['Life Gem', 'Life_Gem.png', 'common'],
      ['Rage Gem', 'Rage_Gem.png', 'common'],
      ['Healing Tome', 'Healing_Tome.png', 'common'],
      ['Fireball', 'Fireball_Equipment.png', 'epic'],
      ['Lavaloon Puppet', 'Lavaloon_Puppet.png', 'epic'],
      ['Heroic Torch', 'Heroic_Torch.png', 'epic']
    ]
  },
  {
    hero: 'Royal Champion',
    gear: [
      ['Royal Gem', 'Royal_Gem.png', 'common'],
      ['Seeking Shield', 'Seeking_Shield.png', 'common'],
      ['Hog Rider Puppet', 'Hog_Rider_Puppet.png', 'common'],
      ['Haste Vial', 'Haste_Vial.png', 'common'],
      ['Rocket Spear', 'Rocket_Spear.png', 'epic'],
      ['Electro Boots', 'Electro_Boots.png', 'epic'],
      ['Frost Flake', 'Frost_Flake.png', 'epic']
    ]
  },
  {
    hero: 'Minion Prince',
    gear: [
      ['Henchmen Puppet', 'Henchmen_Puppet.png', 'common'],
      ['Dark Orb', 'Dark_Orb.png', 'common'],
      ['Metal Pants', 'Metal_Pants.png', 'common'],
      ['Noble Iron', 'Noble_Iron.png', 'common'],
      ['Dark Crown', 'Dark_Crown.png', 'epic'],
      ['Meteor Staff', 'Meteor_Staff.png', 'epic'],
      ['Portal Pendant', 'Portal_Pendant.png', 'epic']
    ]
  },
  {
    hero: 'Dragon Duke',
    gear: [
      ['Fire Heart', 'Fire_Heart.png', 'common'],
      ['Flame Blower', 'Flame_Blower.png', 'common'],
      ['Stun Blaster', 'Stun_Blaster.png', 'common'],
      ['Electro Fangs', 'Electro_Fangs.png', 'common'],
      ['Rocket Backpack', 'Rocket_Backpack.png', 'epic'],
      ['Revenge Deck', 'Revenge_Deck.png', 'epic']
    ]
  }
];

const ORES = [
  { id: 'shiny', name: 'Shiny Ore', offer: 500, className: 'shiny', image: 'Ores/Shiny_Ore.png' },
  { id: 'glowy', name: 'Glowy Ore', offer: 50, className: 'glowy', image: 'Ores/Glowy_Ore.png' },
  { id: 'starry', name: 'Starry Ore', offer: 5, className: 'starry', image: 'Ores/Starry_Ore.png' }
];

const STAR_BONUS = {
  8: [480, 33, 1], 9: [630, 42, 1], 10: [760, 43, 1], 11: [860, 47, 1],
  12: [950, 51, 1], 13: [1050, 56, 1], 14: [1100, 60, 1], 15: [1200, 66, 2],
  16: [1300, 69, 2], 17: [1400, 78, 2], 18: [1500, 81, 2], 19: [1600, 87, 3]
};

const MAX_EQUIPMENT_LEVELS = {
  common: [9, 9, 12, 12, 15, 15, 18, 18, 18, 18, 18, 18],
  epic: [12, 12, 15, 15, 18, 18, 21, 24, 27, 27, 27, 27],
  legendary: [15, 15, 18, 18, 21, 21, 24, 27, 30, 30, 33, 33]
};

// Maximum war reward by enemy Town Hall, before applying the win/loss multiplier.
const TH_RATES = {
  8:  { shiny: 380, glowy: 15, starry: 0 },
  9:  { shiny: 410, glowy: 18, starry: 0 },
  10: { shiny: 460, glowy: 21, starry: 3 },
  11: { shiny: 560, glowy: 24, starry: 3 },
  12: { shiny: 610, glowy: 27, starry: 4 },
  13: { shiny: 710, glowy: 30, starry: 4 },
  14: { shiny: 810, glowy: 33, starry: 5 },
  15: { shiny: 960, glowy: 36, starry: 5 },
  16: { shiny: 1110, glowy: 39, starry: 6 },
  17: { shiny: 1110, glowy: 39, starry: 6 },
  18: { shiny: 1110, glowy: 39, starry: 6 },
  19: { shiny: 1110, glowy: 39, starry: 6 }
};

const STORAGE_KEY = 'ore-planner-v1';
const heroGroups = document.querySelector('#heroGroups');
const oreResults = document.querySelector('#oreResults');
const townHall = document.querySelector('#townHall');
const traderOptions = document.querySelector('#traderOptions');
const oreInventory = document.querySelector('#oreInventory');
const warToggle = document.querySelector('#warToggle');
const warDetails = document.querySelector('#warDetails');
const cwlToggle = document.querySelector('#cwlToggle');
const secondaryWarsToggle = document.querySelector('#secondaryWarsToggle');
const winRate = document.querySelector('#winRate');
const winRateNumber = document.querySelector('#winRateNumber');
let collapsedHeroes = new Set();
let appState = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === 'object') {
      return {
        townHall: saved.townHall || 17,
        war: Boolean(saved.war),
        cwl: Boolean(saved.cwl),
        secondaryWars: Boolean(saved.secondaryWars),
        winRate: saved.winRate === undefined ? 50 : saved.winRate,
        trader: saved.trader || {},
        inventory: saved.inventory || {},
        gear: saved.gear || {}
      };
    }
  } catch (error) {
    console.warn('Could not read the saved planner settings.', error);
  }
  return { townHall: 17, war: false, cwl: false, secondaryWars: false, winRate: 50, trader: {}, inventory: {}, gear: {} };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.warn('Could not save the planner settings.', error);
  }
}

function allGear() {
  return EQUIPMENT.flatMap(group => group.gear.map(([name, image, rarity]) => ({ name, image, rarity, hero: group.hero })));
}

function gearState(name, rarity) {
  if (!appState.gear[name]) {
    const defaultTarget = rarity === 'legendary' ? 33 : rarity === 'epic' ? 27 : 18;
    appState.gear[name] = { active: true, current: 1, target: defaultTarget };
  }
  const item = appState.gear[name];
  const maxLevel = maxLevelFor(rarity);
  item.current = clamp(Number(item.current) || 1, 1, maxLevel);
  item.target = clamp(Number(item.target) || maxLevel, 1, maxLevel);
  return item;
}

function maxLevelFor(rarity) {
  const townHall = clamp(Number(appState.townHall) || 17, 8, 19);
  return MAX_EQUIPMENT_LEVELS[rarity][townHall - 8];
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatNumber(number) {
  return Math.round(number).toLocaleString('en-US');
}

function updateHeroSelectedCounts() {
  EQUIPMENT.forEach(group => {
    const selected = group.gear.filter(([name, , rarity]) => gearState(name, rarity).active).length;
    const count = heroGroups.querySelector(`[data-hero="${group.hero}"] .hero-selected`);
    if (count) count.textContent = `· ${selected} SELECTED`;
  });
}

function renderTownHall() {
  townHall.innerHTML = Array.from({ length: 12 }, (_, i) => {
    const level = i + 8;
    return `<option value="${level}">TH ${level}</option>`;
  }).join('');
  townHall.value = String(clamp(Number(appState.townHall) || 17, 8, 19));
}

function renderEquipment() {
  heroGroups.innerHTML = EQUIPMENT.map((group, groupIndex) => {
    const selected = group.gear.filter(([name, , rarity]) => gearState(name, rarity).active).length;
    const entries = group.gear.map(([name, image, rarity]) => {
      const state = gearState(name, rarity);
      const maxLevel = maxLevelFor(rarity);
      const options = Array.from({ length: maxLevel }, (_, index) => {
        const level = index + 1;
        return `<option value="${level}">${level}</option>`;
      }).join('');
      return `
        <div class="equipment-row${state.active ? '' : ' inactive'}">
          <input type="checkbox" data-gear="${name}" aria-label="Include ${name}" ${state.active ? 'checked' : ''}>
          <div class="equipment-info">
            ${image ? `<img class="equipment-image" src="Equipment/${image}" alt="" loading="lazy">` : '<span class="equipment-image gear-fallback" aria-hidden="true">MA</span>'}
            <div>
              <div class="equipment-name">${name}</div>
              <span class="rarity">${rarity} equipment</span>
            </div>
          </div>
          <label class="level-control"><span>NOW</span><select data-level="current" data-gear="${name}" aria-label="${name} current level">${options}</select></label>
          <div class="goal-control">
            <label class="level-control"><span>GOAL</span><select data-level="target" data-gear="${name}" aria-label="${name} target level">${options}</select></label>
            <button type="button" class="max-level-button" data-max-current="${name}" aria-label="Set ${name} current level to ${maxLevel}">MAX</button>
          </div>
        </div>`;
    }).join('');
    return `
      <article class="hero-card${collapsedHeroes.has(group.hero) ? ' collapsed' : ''}">
        <button type="button" class="hero-header" data-hero="${group.hero}" aria-expanded="${!collapsedHeroes.has(group.hero)}">
          <span class="hero-heading"><span class="hero-number">${String(groupIndex + 1).padStart(2, '0')}</span><span class="hero-name">${group.hero}</span><span class="hero-count">${group.gear.length} ITEMS</span><span class="hero-selected">· ${selected} SELECTED</span></span>
          <span class="hero-chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="equipment-list">${entries}</div>
      </article>`;
  }).join('');

  allGear().forEach(item => {
    const state = gearState(item.name, item.rarity);
    heroGroups.querySelector(`[data-level="current"][data-gear="${item.name}"]`).value = String(state.current);
    heroGroups.querySelector(`[data-level="target"][data-gear="${item.name}"]`).value = String(state.target);
  });
  updateToggleAllLabel();
}

function renderOreInventory() {
  oreInventory.innerHTML = ORES.map(ore => `
    <label class="inventory-row">
      <span class="inventory-name"><img class="ore-icon" src="${ore.image}" alt="">${ore.name}</span>
      <input type="number" min="0" step="1" value="${Math.max(0, Math.floor(Number(appState.inventory[ore.id]) || 0))}" data-inventory="${ore.id}" aria-label="${ore.name} currently owned">
    </label>`).join('');
}

function renderTrader() {
  traderOptions.innerHTML = ORES.map(ore => {
    const quantity = clamp(Number(appState.trader[ore.id]) || 0, 0, 2);
    return `
      <div class="trader-row">
        <input type="checkbox" data-trader-check="${ore.id}" aria-label="Buy ${ore.name} from the trader" ${quantity > 0 ? 'checked' : ''}>
        <span class="trader-name">${ore.name} <span class="trader-offer">· ${formatNumber(ore.offer)} / offer</span></span>
        <select class="trader-qty" data-trader-qty="${ore.id}" aria-label="${ore.name} weekly offers" ${quantity > 0 ? '' : 'disabled'}>
          <option value="1">1 / wk</option><option value="2">2 / wk</option>
        </select>
      </div>`;
  }).join('');
  ORES.forEach(ore => {
    const quantity = clamp(Number(appState.trader[ore.id]) || 0, 0, 2);
    if (quantity > 0) traderOptions.querySelector(`[data-trader-qty="${ore.id}"]`).value = String(quantity);
  });
}

function costBetween(rarity, current, target) {
  const total = { shiny: 0, glowy: 0, starry: 0 };
  if (target <= current) return total;
  const costs = COSTS[rarity];
  for (let level = current; level < target; level += 1) {
    total.shiny += costs.shiny[level] || 0;
    total.glowy += costs.glowy[level] || 0;
    total.starry += costs.starry[level] || 0;
  }
  return total;
}

function getTotals() {
  const gross = { shiny: 0, glowy: 0, starry: 0 };
  let activeCount = 0;
  allGear().forEach(item => {
    const state = gearState(item.name, item.rarity);
    if (!state.active) return;
    activeCount += 1;
    const cost = costBetween(item.rarity, state.current, state.target);
    ORES.forEach(ore => { gross[ore.id] += cost[ore.id]; });
  });
  const required = {};
  ORES.forEach(ore => {
    const inventory = Math.max(0, Math.floor(Number(appState.inventory[ore.id]) || 0));
    required[ore.id] = Math.max(0, gross[ore.id] - inventory);
  });
  return { required, activeCount };
}

function getDailyIncome(date) {
  const th = clamp(Number(appState.townHall) || 17, 8, 19);
  const warRates = TH_RATES[th];
  const daily = [...(STAR_BONUS[th] || STAR_BONUS[17])];
  daily[1] += 10 / 7;
  if (appState.war && date) {
    const winFraction = clamp(Number(appState.winRate) || 0, 0, 100) / 100;
    const expectedWarReward = 0.5 + (0.5 * winFraction);
    const warOre = [warRates.shiny, warRates.glowy, warRates.starry];
    const day = date.getDate();
    let attacks = 0;
    if (day > 2) {
      if (appState.cwl) {
        if (day >= 3 && day <= 9) {
          attacks += 1;
          if (appState.secondaryWars && [3, 5, 7].includes(day)) attacks += 2;
        }
        if (day >= 10 && day <= 30 && day % 2 === 0) attacks += 2;
      } else if (day <= 29 && day % 2 === 1) {
        attacks += 2;
      }
    }
    warOre.forEach((amount, index) => { daily[index] += amount * expectedWarReward * attacks; });
  }
  ORES.forEach((ore, index) => { daily[index] += (Number(appState.trader[ore.id]) || 0) * ore.offer / 7; });
  return daily;
}

function averageDailyIncome() {
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const monthly = [0, 0, 0];
  for (let day = 1; day <= daysInMonth; day += 1) {
    const income = getDailyIncome(new Date(now.getFullYear(), now.getMonth(), day));
    income.forEach((amount, index) => { monthly[index] += amount; });
  }
  return monthly.map(amount => amount / daysInMonth);
}

function daysToGoal(amount, oreIndex) {
  if (amount <= 0) return 0;
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  let accrued = 0;
  for (let days = 1; days <= 36500; days += 1) {
    const income = getDailyIncome(date);
    accrued += income[oreIndex];
    if (accrued >= amount) return days;
    date.setDate(date.getDate() + 1);
  }
  return Infinity;
}

function durationLabel(days) {
  if (days === 0) return 'Complete';
  const years = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30.4375);
  const remainingDays = Math.floor(days - years * 365 - months * 30.4375);
  const parts = [];
  if (years) parts.push(`${years}y`);
  if (months) parts.push(`${months}mo`);
  if (!years && !months || remainingDays > 0) parts.push(`${remainingDays}d`);
  return parts.slice(0, 2).join(' ');
}

function dateAfter(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function renderForecast() {
  const { required, activeCount } = getTotals();
  const daily = averageDailyIncome();
  oreResults.innerHTML = ORES.map((ore, index) => {
    const days = daysToGoal(required[ore.id], index);
    const time = Number.isFinite(days) ? durationLabel(days) : 'No income';
    const finish = Number.isFinite(days) ? (days === 0 ? 'Goal already met' : dateAfter(days)) : 'No finish date';
    return `
      <article class="ore-card ${ore.className}">
        <div class="ore-label"><img class="ore-icon" src="${ore.image}" alt="">${ore.name}</div>
        <div class="ore-time">${time}</div>
        <div class="ore-date">${finish}</div>
      </article>`;
  }).join('');
  document.querySelector('#activeSummary').textContent = `${activeCount} item${activeCount === 1 ? '' : 's'} selected · ${formatNumber(required.shiny)} Shiny · ${formatNumber(required.glowy)} Glowy · ${formatNumber(required.starry)} Starry still needed`;
  document.querySelector('#incomeContext').textContent = `TH ${appState.townHall} Star Bonus${appState.war ? ' + wars' : ''} · trader`;
  document.querySelector('#incomeBreakdown').innerHTML = ORES.map((ore, index) => `
    <div class="income-line">
      <span>${ore.name}</span>
      <strong>${formatNumber(daily[index])} / day</strong>
    </div>`).join('');
  const percent = clamp(Number(appState.winRate) || 0, 0, 100);
  winRateNumber.value = String(percent);
  winRate.style.background = `linear-gradient(to right, var(--orange) ${percent}%, #3b413c ${percent}%)`;
  warDetails.classList.toggle('disabled', !appState.war);
  warToggle.checked = Boolean(appState.war);
  cwlToggle.checked = Boolean(appState.cwl);
  secondaryWarsToggle.checked = Boolean(appState.secondaryWars);
  winRate.disabled = !appState.war;
  winRateNumber.disabled = !appState.war;
  cwlToggle.disabled = !appState.war;
  secondaryWarsToggle.disabled = !appState.war || !appState.cwl;
  winRate.value = String(percent);
}

function updateToggleAllLabel() {
  const allSelected = allGear().every(item => gearState(item.name, item.rarity).active);
  document.querySelector('#toggleAll').textContent = allSelected ? 'Deselect all' : 'Select all';
}

function update() {
  saveState();
  renderForecast();
  updateToggleAllLabel();
  updateHeroSelectedCounts();
}

function render() {
  renderTownHall();
  renderEquipment();
  renderTrader();
  renderOreInventory();
  renderForecast();
}

heroGroups.addEventListener('change', event => {
  const target = event.target;
  const name = target.dataset.gear;
  if (!name) return;
  const item = allGear().find(entry => entry.name === name);
  const state = gearState(item.name, item.rarity);
  if (target.type === 'checkbox') {
    state.active = target.checked;
    target.closest('.equipment-row').classList.toggle('inactive', !state.active);
  } else {
    state[target.dataset.level] = Number(target.value);
  }
  update();
});

heroGroups.addEventListener('click', event => {
  const maxButton = event.target.closest('[data-max-current]');
  if (maxButton) {
    const item = allGear().find(entry => entry.name === maxButton.dataset.maxCurrent);
    if (!item) return;
    gearState(item.name, item.rarity).current = maxLevelFor(item.rarity);
    renderEquipment();
    update();
    return;
  }
  const header = event.target.closest('.hero-header');
  if (!header) return;
  const hero = header.dataset.hero;
  if (collapsedHeroes.has(hero)) collapsedHeroes.delete(hero);
  else collapsedHeroes.add(hero);
  const card = header.closest('.hero-card');
  card.classList.toggle('collapsed', collapsedHeroes.has(hero));
  header.setAttribute('aria-expanded', String(!collapsedHeroes.has(hero)));
});

townHall.addEventListener('change', () => {
  appState.townHall = Number(townHall.value);
  renderEquipment();
  update();
});

oreInventory.addEventListener('change', event => {
  const oreId = event.target.dataset.inventory;
  if (!oreId) return;
  appState.inventory[oreId] = Math.max(0, Math.floor(Number(event.target.value) || 0));
  event.target.value = String(appState.inventory[oreId]);
  update();
});

traderOptions.addEventListener('change', event => {
  const target = event.target;
  const oreId = target.dataset.traderCheck || target.dataset.traderQty;
  if (!oreId) return;
  if (target.dataset.traderCheck) {
    const quantity = target.checked ? 1 : 0;
    appState.trader[oreId] = quantity;
    const qtySelect = traderOptions.querySelector(`[data-trader-qty="${oreId}"]`);
    qtySelect.disabled = !target.checked;
    if (target.checked) qtySelect.value = '1';
  } else {
    appState.trader[oreId] = Number(target.value);
    traderOptions.querySelector(`[data-trader-check="${oreId}"]`).checked = true;
  }
  update();
});

warToggle.addEventListener('change', () => {
  appState.war = warToggle.checked;
  update();
});

cwlToggle.addEventListener('change', () => {
  appState.cwl = cwlToggle.checked;
  update();
});

secondaryWarsToggle.addEventListener('change', () => {
  appState.secondaryWars = secondaryWarsToggle.checked;
  update();
});

winRate.addEventListener('input', () => {
  appState.winRate = Number(winRate.value);
  update();
});

winRateNumber.addEventListener('change', () => {
  appState.winRate = clamp(Number(winRateNumber.value) || 0, 0, 100);
  update();
});

document.querySelector('#toggleAll').addEventListener('click', () => {
  const shouldSelect = !allGear().every(item => gearState(item.name, item.rarity).active);
  allGear().forEach(item => { gearState(item.name, item.rarity).active = shouldSelect; });
  renderEquipment();
  update();
});

document.querySelector('#resetButton').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  appState = { townHall: 17, war: false, cwl: false, secondaryWars: false, winRate: 50, trader: {}, inventory: {}, gear: {} };
  collapsedHeroes.clear();
  render();
});

render();
