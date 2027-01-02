# Sogrom's D&D Dice - Classes

<img src="assets/cover.webp" alt="Some of the dice">

Roll with dice for your Dungeons & Dragons class in Foundry VTT. There are 13 sets for [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice), one for each class, with its own symbol. They all move while they're on the table, and 3 glow.

> **For personal use only.** You're welcome to install the module and roll its dice in your own games. Please don't copy, reuse, share or republish any of it. Only Foundry Gaming, which makes Foundry VTT, may distribute it. This isn't an open source project, and contributions aren't accepted. See the [LICENSE](LICENSE).

[The dice](#the-dice) · [Installing](#installing) · [Choosing your dice](#choosing-your-dice) · [Settings](#settings) · [Coins](#coins) · [Hidden rolls](#hidden-rolls) · [Sogrom's other dice](#sogroms-other-dice)

## The dice

Every set has a d2, d4, d6, d8, d10, d12, d20, d100, a Fate die (`/roll 1df`) and a coin. These are the d20s, as they look in Foundry. Sets marked 🔆 also glow.

Each has its class's own symbol, in its look and on its coin. The symbols come from the D&D system. The Artificer's comes from the official Eberron: Forge of the Artificer module, and is a cog if you don't have that.

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/artificer.webp" width="190" alt="Artificer d20"><br>
      <b>Artificer</b><br>A blueprint, with its machine already turning
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/barbarian.webp" width="190" alt="Barbarian d20"><br>
      <b>Barbarian</b><br>Rage that smoulders under the skin
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/bard.webp" width="190" alt="Bard d20"><br>
      <b>Bard</b><br>Music that ripples along its staves
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/cleric.webp" width="190" alt="Cleric d20"><br>
      <b>Cleric</b><br>A rose window, with the sun moving behind
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/druid.webp" width="190" alt="Druid d20"><br>
      <b>Druid</b><br>Tree rings that turn with the seasons, and a few tracks
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/fighter.webp" width="190" alt="Fighter d20"><br>
      <b>Fighter</b><br>Plate armour catching the light
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/monk.webp" width="190" alt="Monk d20"><br>
      <b>Monk</b><br>Ripples through a raked garden
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/paladin.webp" width="190" alt="Paladin d20"><br>
      <b>Paladin 🔆</b><br>Golden wings, with a steady light
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/ranger.webp" width="190" alt="Ranger d20"><br>
      <b>Ranger</b><br>Wild hills, with the trail marked out
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/rogue.webp" width="190" alt="Rogue d20"><br>
      <b>Rogue</b><br>Moonlight through the shutters
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/sorcerer.webp" width="190" alt="Sorcerer d20"><br>
      <b>Sorcerer 🔆</b><br>Wild magic, never the same twice
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/warlock.webp" width="190" alt="Warlock d20"><br>
      <b>Warlock 🔆</b><br>The patron's eye, burning like an eclipse
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/wizard.webp" width="190" alt="Wizard d20"><br>
      <b>Wizard</b><br>A spellbook writing itself
    </td>
  </tr>
</table>

## Installing

You need Foundry VTT v14 and Dice So Nice 7.0.0 or later. It's only for D&D worlds, as the class symbols come from the D&D system.

1. On Foundry's setup screen, open **Add-on Modules** and choose **Install Module**.
2. Paste this into **Manifest URL**, and choose **Install**:

   ```
   https://github.com/IainFielding/Foundry-DnD-Dice-Classes/releases/latest/download/module.json
   ```

3. Turn on **Sogrom's D&D Dice - Classes** and **Dice So Nice** in your world.

It's about 25 MB. To update, choose **Update** beside the module on the setup screen.

## Choosing your dice

Open Dice So Nice's settings and pick a set under **D&D: Classes**. Each player picks their own, for all their dice or for each type.

## Settings

These are in Dice So Nice's settings: choose the cog beside your dice pack. Each set has its own, and everyone sees what you pick. Only **Animated dice** starts turned on, so the rest are yours to turn on if you'd like them.

- **Animated dice:** turn it off to have a set's dice stay still.
- **The highest side:** to have the D&D dragon ampersand in place of the highest number, such as the 20 on a d20, use **Highest side**. The d4 and the coin stay as they are. It's only in D&D worlds, as the ampersand comes from the D&D system.
- **Reacting to the roll:** every set can react when a die rolls its highest number, or its lowest. Sets marked 🔆 shine brighter, or dim. On the others a bright gleam crosses the die, or its colour drains away. It starts turned off. To turn it on for a set, use **React to the highest and lowest numbers**. Coins, d2s, d4s and hidden rolls never react, and nor do any dice while **Animated dice** is off.
- **Seeing them for longer:** Dice So Nice clears dice away two seconds after they land. To give them longer, raise **Millisecs Before Hiding** or turn off **Automatically Hide** in its settings.
- **Seeing the glow:** turn on **Realistic lighting** and **Glowing lights** in Dice So Nice's settings.

If dice slow your computer down, turn down the shadows and the other graphics in Dice So Nice's settings.

## Coins

Flip a coin with `/roll 1dc`. It's gold in every set, with the class's own symbol engraved on heads and Foundry's logo on tails. A d2 is a coin with numbers, in the set's own look.

## Hidden rolls

Each set has its own ghost dice, with "?" on every side, so a hidden roll doesn't give its result away. They don't move or glow. Turn on **Show Ghost dice for hidden rolls** in Dice So Nice's settings.

## Sogrom's other dice

They all work together, and none of the sets are the same:

- [Sogrom's D&D Dice](https://github.com/IainFielding/Foundry-DnD-Dice) has 15 sets, for the core rulebooks and the starter set
- [Sogrom's D&D Dice - Forgotten Realms](https://github.com/IainFielding/Foundry-DnD-Dice-Forgotten-Realms) has 39 sets, for Faerûn and its adventures
- [Sogrom's D&D Dice - Eberron](https://github.com/IainFielding/Foundry-DnD-Dice-Eberron) has 9 sets, for Eberron
- [Sogrom's D&D Dice - Other Worlds](https://github.com/IainFielding/Foundry-DnD-Dice-Other-Worlds) has 18 sets, for Ravenloft, Theros, the Feywild and beyond
- [Sogrom's D&D Dice - World of Warcraft](https://github.com/IainFielding/Foundry-DnD-Dice-World-of-Warcraft) has 12 sets, for World of Warcraft
- [Sogrom's D&D Dice - Dragons](https://github.com/IainFielding/Foundry-DnD-Dice-Dragons) has 15 sets, for chromatic, metallic and gem dragons
- [Sogrom's D&D Dice - Species](https://github.com/IainFielding/Foundry-DnD-Dice-Species) has 31 sets, for the species, from the Aasimar to the Worgen
- [Sogrom's D&D Dice - Monsters](https://github.com/IainFielding/Foundry-DnD-Dice-Monsters) has 17 sets, for monsters, from the Beholder to the Tarrasque
- [Sogrom's D&D Dice - Damage Types](https://github.com/IainFielding/Foundry-DnD-Dice-Damage-Types) has 13 sets, one for each type of damage
- [Sogrom's D&D Dice - Legends & Villains](https://github.com/IainFielding/Foundry-DnD-Dice-Legends-Villains) has 24 sets, for famous heroes and villains

## Credits

Most of the symbols are from [game-icons.net](https://game-icons.net), by its contributors, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). This module isn't affiliated with or endorsed by Wizards of the Coast. See [LICENSE](LICENSE).

What's new is on the [releases page](https://github.com/IainFielding/Foundry-DnD-Dice-Classes/releases).
