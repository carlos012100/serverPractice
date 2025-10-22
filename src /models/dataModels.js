//we load mongoose 
const mongoose = require('mongoose')

//we use the in build schema framework from mongoose
const {Schema} = mongoose

const factionArray = new Schema( {
    name: String,
    alignment: String,
    leader: leaderAtt,
    stronghold: String,
    members: Number
})
const leaderAtt = new Schema (
{
    name: String,
    race: String,
    level: Number
})

const charactersArray = new Schema ({
    name : String,
    race: String,
    class: String,
    level: Number,
    inventory: [inventoryArray],
    stats: statsAtt,
    questsCompleted: [Number],
    affiliation: String
})

const statsAtt = new Schema ({
    strength : Number,
    dexterity: Number,
    constitution: Number,
    intelligence: Number,
    charisma: Number

})

const inventoryArray = new Schema (
{
    item: String,
    rarity: String
})
const questAtt = new Schema ({

    id: Number,
    title: String,
    difficulty: String,
    reward: rewardItem,
    status: String
})
const itemsSpecs = new Schema ({
    name: String,
    type: String,
    rarity: String,
    effects: effectSpecs,
    price: Number
})
const rewardItem = new Schema ({
    gold: Number,
    item: String,
    exp: Number
})

const effectSpecs = new Schema ({
    fire_resistance: String,
    mana_regen: String
})
const databaseSchema = new Schema ({
    world: String,
    factions: [factionArray],
    characters: [charactersArray],
    quests: [questAtt],
    items: [itemsSpecs]
})

// {
//   "world": "Eldoria",
//   "factions": [
//     {
//       "name": "Order of the Silver Flame",
//       "alignment": "Lawful Good",
//       "leader": {
//         "name": "High Paladin Arcturus",
//         "race": "Human",
//         "level": 45
//       },
//       "stronghold": "Sanctum of Light",
//       "members": 320
//     },
//     {
//       "name": "Crimson Veil",
//       "alignment": "Chaotic Neutral",
//       "leader": {
//         "name": "Lady Virella",
//         "race": "Elf",
//         "level": 39
//       },
//       "stronghold": "Whispering Spire",
//       "members": 210
//     }
//   ],
//   "characters": [
//     {
//       "name": "Kael Stormblade",
//       "race": "Half-Orc",
//       "class": "Warrior",
//       "level": 18,
//       "inventory": [
//         { "item": "Greatsword of the Fallen", "rarity": "rare" },
//         { "item": "Iron Rations", "rarity": "common" },
//         { "item": "Potion of Strength", "rarity": "uncommon" }
//       ],
//       "stats": {
//         "strength": 22,
//         "dexterity": 12,
//         "constitution": 19,
//         "intelligence": 8,
//         "charisma": 10
//       },
//       "questsCompleted": [1001, 1003, 1005],
//       "affiliation": "Order of the Silver Flame"
//     },
//     {
//       "name": "Seris Nightwhisper",
//       "race": "Dark Elf",
//       "class": "Assassin",
//       "level": 20,
//       "inventory": [
//         { "item": "Dagger of Shadows", "rarity": "epic" },
//         { "item": "Cloak of Veiled Steps", "rarity": "rare" },
//         { "item": "Poison Vial", "rarity": "common" }
//       ],
//       "stats": {
//         "strength": 14,
//         "dexterity": 25,
//         "constitution": 10,
//         "intelligence": 16,
//         "charisma": 12
//       },
//       "questsCompleted": [1002, 1004],
//       "affiliation": "Crimson Veil"
//     }
//   ],
//   "quests": [
//     {
//       "id": 1001,
//       "title": "The Dragon Beneath the Mountain",
//       "difficulty": "hard",
//       "reward": {
//         "gold": 1200,
//         "item": "Flameheart Pendant",
//         "exp": 5000
//       },
//       "status": "completed"
//     },
//     {
//       "id": 1002,
//       "title": "Shadows Over Silverkeep",
//       "difficulty": "medium",
//       "reward": {
//         "gold": 800,
//         "item": "Dagger of Shadows",
//         "exp": 3500
//       },
//       "status": "completed"
//     },
//     {
//       "id": 1003,
//       "title": "The Lost Caravan",
//       "difficulty": "easy",
//       "reward": {
//         "gold": 400,
//         "item": "Traveler’s Cloak",
//         "exp": 1000
//       },
//       "status": "completed"
//     },
//     {
//       "id": 1004,
//       "title": "Echoes in the Abyss",
//       "difficulty": "hard",
//       "reward": {
//         "gold": 1500,
//         "item": "Ring of the Void",
//         "exp": 6000
//       },
//       "status": "completed"
//     },
//     {
//       "id": 1005,
//       "title": "The Siege of Brightwatch",
//       "difficulty": "very hard",
//       "reward": {
//         "gold": 2000,
//         "item": "Greatsword of the Fallen",
//         "exp": 7500
//       },
//       "status": "completed"
//     }
//   ],
//   "items": [
//     {
//       "name": "Flameheart Pendant",
//       "type": "Accessory",
//       "rarity": "rare",
//       "effects": {
//         "fire_resistance": "+20%",
//         "mana_regen": "+10%"
//       },
//       "price": 1200
//     },
//     {
//       "name": "Ring of the Void",
//       "type": "Ring",
//       "rarity": "epic",
//       "effects": {
//         "shadow_damage": "+25%",
//         "stealth": "+15%"
//       },
//       "price": 3000
//     },
//     {
//       "name": "Traveler’s Cloak",
//       "type": "Armor",
//       "rarity": "uncommon",
//       "effects": {
//         "movement_speed": "+10%",
//         "cold_resistance": "+5%"
//       },
//       "price": 750
//     }
//   ]
// }
module.exports = mongoose.model('dataModels',databaseSchema)