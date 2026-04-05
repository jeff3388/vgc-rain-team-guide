# VGC Rain Team Guide 2025 — Kyogre Rain Team Building for Regulation G

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Last Commit](https://img.shields.io/github/last-commit/twjojo/vgc-rain-team-guide)
![Stars](https://img.shields.io/github/stars/twjojo/vgc-rain-team-guide)

A complete data reference for building **VGC rain teams** in Regulation G (2025 season). Covers Kyogre rain team archetypes, Water Spout damage at varying HP, Thunder accuracy under rain, and full 6-Pokémon team templates.

---

## Why Kyogre Rain Is Tier-1 in Regulation G

Kyogre's **Drizzle** ability sets permanent Heavy Rain that provides:

1. **Water-type moves deal 1.5× damage** — Water Spout at full HP is equivalent to a ~225 BP move
2. **Thunder hits with 100% accuracy** — Bypasses rain's normal miss chance; synergizes with Flutter Mane
3. **Fire-type moves deal 0.5×** — Counters Koraidon and Groudon sun cores
4. **Kyogre's Origin Pulse bypasses Protect** — *No*, but hits both opponents and can't be blocked by Rage Powder

---

## Water Spout Damage at Level 50

Water Spout's base power scales with **current HP percentage**:

```
BP = floor(150 × currentHP / maxHP)

At 100% HP: 150 BP (under Rain = equivalent 225 BP)
At  75% HP: 112 BP
At  50% HP:  75 BP
At  25% HP:  37 BP
```

### Damage Examples (Modest Kyogre, 252 SpA, Rain):

```
vs 252 HP / 0 SpD Incineroar:   84–99%  (high roll OHKO)
vs 252 HP / 4 SpD Flutter Mane: 91–108% (OHKO range)
vs 252 HP / 252 SpD Cresselia:  40–48%  (2HKO guaranteed)
vs 252 HP / 4 SpD Koraidon:     63–75%  (2HKO)
```

---

## Thunder Under Rain — 100% Accuracy

Under Heavy Rain, Thunder hits with 100% accuracy (no miss). This makes Flutter Mane + Kyogre a powerful electric coverage pair:

```json
[
  {
    "move": "Thunder",
    "basePower": 110,
    "accuracy_normal": "70%",
    "accuracy_rain": "100%",
    "bestUsers": ["Kyogre", "Flutter Mane", "Miraidon"],
    "note": "30% paralysis chance — valuable secondary effect in doubles"
  }
]
```

---

## Kyogre EV Spreads

### Choice Scarf (Speed Control)
```
Nature: Modest
EVs: 4 HP / 252 SpA / 252 Spe
Moves: Water Spout, Origin Pulse, Ice Beam, Thunder
Item: Choice Scarf
Notes: Outspeed max Speed Flutter Mane at 1.5× speed
```

### Assault Vest (Bulky)
```
Nature: Modest
EVs: 252 HP / 252 SpA / 4 SpD
Moves: Water Spout, Origin Pulse, Ice Beam, Thunder
Item: Assault Vest
Notes: Survives Timid Koraidon Dragon Claw + Incineroar Flare Blitz
```

---

## Rain Team Templates

### Template 1 — Kyogre Tailwind Rain
```
Kyogre @ Choice Scarf
Nature: Modest | EVs: 4 HP / 252 SpA / 252 Spe
- Water Spout
- Origin Pulse
- Ice Beam
- Thunder

Incineroar @ Assault Vest
Nature: Careful | EVs: 252 HP / 4 Atk / 100 Def / 148 SpD / 4 Spe
- Fake Out
- Knock Off
- Flare Blitz
- Parting Shot

Tornadus @ Focus Sash
Nature: Timid | EVs: 4 HP / 252 SpA / 252 Spe
- Tailwind
- Hurricane
- Bleakwind Storm
- Protect

Flutter Mane @ Booster Energy
Nature: Timid | EVs: 4 HP / 252 SpA / 252 Spe
- Moonblast
- Thunder
- Shadow Ball
- Protect

Rillaboom @ Assault Vest
Nature: Adamant | EVs: 252 HP / 252 Atk / 4 SpD
- Grassy Glide
- Wood Hammer
- Fake Out
- U-turn

Amoonguss @ Rocky Helmet
Nature: Calm | EVs: 252 HP / 148 Def / 108 SpD
- Spore
- Pollen Puff
- Rage Powder
- Protect
```

### Template 2 — Kyogre + Calyrex-Shadow
```
Kyogre @ Assault Vest
Nature: Modest | EVs: 252 HP / 252 SpA / 4 SpD
- Water Spout
- Origin Pulse
- Ice Beam
- Thunder

Calyrex-Shadow @ Focus Sash
Nature: Timid | EVs: 4 HP / 252 SpA / 252 Spe
- Astral Barrage
- Psyshock
- Draining Kiss
- Protect

Incineroar @ Assault Vest
Nature: Careful | EVs: 252 HP / 4 Atk / 100 Def / 148 SpD / 4 Spe
- Fake Out
- Knock Off
- Flare Blitz
- Parting Shot

Tornadus @ Focus Sash
Nature: Timid | EVs: 4 HP / 252 SpA / 252 Spe
- Tailwind
- Hurricane
- Taunt
- Protect

Rillaboom @ Assault Vest
Nature: Adamant | EVs: 252 HP / 252 Atk / 4 SpD
- Grassy Glide
- Wood Hammer
- Fake Out
- U-turn

Amoonguss @ Rocky Helmet
Nature: Calm | EVs: 252 HP / 148 Def / 108 SpD
- Spore
- Pollen Puff
- Rage Powder
- Protect
```

---

## Rain vs Sun Matchup

| Threat | Rain Response | Notes |
|--------|--------------|-------|
| Koraidon sun core | Water Spout 2HKO under rain | Must preserve Kyogre HP |
| Groudon Drought override | Switch Kyogre back in | Re-triggers Drizzle on entry |
| Flutter Mane Moonblast | Ice Beam OHKO range | 252 SpA Modest Kyogre |
| Incineroar Intimidate | Origin Pulse ignores Attack | Special attacker unaffected |

---

## How to Use

```bash
git clone https://github.com/twjojo/vgc-rain-team-guide
cd vgc-rain-team-guide

# Calculate Water Spout damage at specific HP
node cli.js --water-spout --hp 75

# Show Thunder accuracy by weather
node cli.js --thunder

# List all rain team templates
node cli.js --templates
```

---

## Related Tools

- [Kyogre rain team strategy and damage calcs](https://pokestats.cc/guides/rain-team-guide) — Full rain team guide with Origin Pulse calculations and weather war counter-strategies
- [VGC damage calculator](https://pokestats.cc/pokedex/damage-calculator) — Calculate exact Water Spout damage at any HP percentage

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add team templates, update damage calculations, or contribute matchup data.

---

## License

MIT License.
