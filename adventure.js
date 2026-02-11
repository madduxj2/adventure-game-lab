"use strict";

/* =========================
   Part 1: Humble Beginnings
   ========================= */

const adventurerObj = {
  name: "Robin",
  health: 10,
  inventory: ["sword", "potion", "artifact"],
  companion: {
    name: "Leo",
    type: "Cat",
    companion: {
      name: "Frank",
      type: "Flea",
      belongings: ["small hat", "sunglasses"],
    },
  },
  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  },
};

// 🧪 Practice exercise: loop inventory
console.log("Robin's inventory (object version):");
for (const item of adventurerObj.inventory) {
  console.log("-", item);
}
adventurerObj.roll();
adventurerObj.roll(2);

/* ======================
   Part 2: Class Fantasy
   ====================== */

class Character {
  static MAX_HEALTH = 100; // Part 4

  constructor(name) {
    this.name = name;
    this.health = Character.MAX_HEALTH;
    this.inventory = [];
  }

  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }
}

// Re-create Robin with Character
const robinCharacter = new Character("Robin");
robinCharacter.inventory = ["sword", "potion", "artifact"];
robinCharacter.companion = new Character("Leo");
robinCharacter.companion.type = "Cat";
robinCharacter.companion.companion = new Character("Frank");
robinCharacter.companion.companion.type = "Flea";
robinCharacter.companion.companion.inventory = ["small hat", "sunglasses"];

robinCharacter.roll();
robinCharacter.companion.roll();
robinCharacter.companion.companion.roll();

/* =======================
   Part 3: Class Features
   ======================= */

// Companion class (specific properties/methods)
class Companion extends Character {
  constructor(name, type, ownerName = null) {
    super(name);
    this.type = type;
    this.ownerName = ownerName;
    this.loyalty = 5; // customizable instance property
  }

  assist() {
    // a simple helper action
    console.log(`${this.name} the ${this.type} assists${this.ownerName ? ` ${this.ownerName}` : ""}!`);
    this.loyalty = Math.min(this.loyalty + 1, 10);
    return this.loyalty;
  }
}

// Adventurer extends Character
class Adventurer extends Character {
  static ROLES = ["Fighter", "Healer", "Wizard"]; // Part 4

  constructor(name, role) {
    super(name);

    if (!Adventurer.ROLES.includes(role)) {
      throw new Error(
        `Invalid role "${role}". Choose one of: ${Adventurer.ROLES.join(", ")}`
      );
    }

    this.role = role;
    this.health = Character.MAX_HEALTH; // explicit, uses static MAX_HEALTH
    this.inventory.push("bedroll", "50 gold coins");

    // customizable per instance
    this.attackMod = 0;
    this.defense = 0;
  }

  scout() {
    console.log(`${this.name} is scouting ahead...`);
    return super.roll();
  }

  // Part 6: duel method
  duel(opponent) {
    if (!(opponent instanceof Adventurer)) {
      throw new Error("duel() requires another Adventurer.");
    }

    console.log(`\n⚔️  DUEL START: ${this.name} (${this.role}) vs ${opponent.name} (${opponent.role})`);
    console.log(`Win condition: someone drops to 50 health or below.\n`);

    let round = 1;
    while (this.health > 50 && opponent.health > 50) {
      console.log(`--- Round ${round} ---`);

      // role-based tiny bonus example (optional creativity)
      const myBonus = this.role === "Fighter" ? 2 : this.role === "Wizard" ? 1 : 0;
      const oppBonus = opponent.role === "Fighter" ? 2 : opponent.role === "Wizard" ? 1 : 0;

      const myRoll = this.roll(this.attackMod + myBonus);
      const oppRoll = opponent.roll(opponent.attackMod + oppBonus);

      if (myRoll === oppRoll) {
        console.log("Tie! No damage dealt.");
      } else if (myRoll < oppRoll) {
        this.takeDamage(1);
        console.log(`${opponent.name} wins the round! ${this.name} takes 1 damage.`);
      } else {
        opponent.takeDamage(1);
        console.log(`${this.name} wins the round! ${opponent.name} takes 1 damage.`);
      }

      console.log(`${this.name} health: ${this.health} | ${opponent.name} health: ${opponent.health}\n`);
      round++;
    }

    const winner = this.health > opponent.health ? this : opponent;
    console.log(`🏆 WINNER: ${winner.name} with ${winner.health} health!\n`);
    return winner;
  }

  takeDamage(amount) {
    // uses defense (customizable property)
    const mitigated = Math.max(0, amount - this.defense);
    this.health = Math.max(0, this.health - mitigated);
    return this.health;
  }

  // extra creative methods
  rest() {
    const heal = 5;
    this.health = Math.min(Character.MAX_HEALTH, this.health + heal);
    console.log(`${this.name} rests and recovers ${heal} health (now ${this.health}).`);
    return this.health;
  }

  usePotion() {
    const idx = this.inventory.indexOf("potion");
    if (idx === -1) {
      console.log(`${this.name} has no potion!`);
      return false;
    }
    this.inventory.splice(idx, 1);
    this.health = Math.min(Character.MAX_HEALTH, this.health + 10);
    console.log(`${this.name} uses a potion and heals to ${this.health}.`);
    return true;
  }
}

/* =======================
   Part 5: Gather Your Party
   ======================= */

class AdventurerFactory {
  constructor(role) {
    if (!Adventurer.ROLES.includes(role)) {
      throw new Error(`Factory role must be one of: ${Adventurer.ROLES.join(", ")}`);
    }
    this.role = role;
    this.adventurers = [];
  }

  generate(name) {
    const newAdventurer = new Adventurer(name, this.role);
    this.adventurers.push(newAdventurer);
    return newAdventurer; // IMPORTANT so const robin = healers.generate("Robin") works
  }

  findByIndex(index) {
    return this.adventurers[index];
  }

  findByName(name) {
    return this.adventurers.find((a) => a.name === name);
  }
}

/* =====================
   Demo: Using new classes
   ===================== */

const healers = new AdventurerFactory("Healer");
const fighters = new AdventurerFactory("Fighter");

const robin = healers.generate("Robin");
robin.inventory.push("potion"); // instance customization
robin.attackMod = 1;

robin.companion = new Companion("Leo", "Cat", robin.name);
robin.companion.inventory.push("yarn ball");
robin.companion.companion = new Companion("Frank", "Flea", "Leo");
robin.companion.companion.inventory.push("small hat", "sunglasses");

const marian = fighters.generate("Marian");
marian.defense = 1; // instance customization

console.log("\nCompanion actions:");
robin.companion.assist();
robin.companion.companion.assist();

console.log("\nScouting:");
robin.scout();

console.log("\nStarting duel:");
robin.duel(marian);
