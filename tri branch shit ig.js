// const onlyAcceptInArc = require('../controller.js')
const g = require('../gunvals.js')
const { combineStats, addAura, weaponArray } = require('../facilitators.js');
const { base, statnames, dfltskl, smshskl } = require('../constants.js');
const { motor } = require('./custgunvals.js');
alreadySeen = [],
next = ['basic']
let tr = 180
let DA = 0.5
let SA = 0.1
let HA = -1
let AS = 0.8
let HC = "#fc4242"
let DC = "#00ffa6"

Class.addons.UPGRADES_TIER_0.push(["node", "base", "trunk"])

// auras
Class.asha = {
PARENT: "genericTank",
    CONTROLLERS: ["disableOnOverride", "scaleWithMaster"],
};
Class.tenta = {
PARENT: "genericTank",
    CONTROLLERS: ["disableOnOverride", "scaleWithMaster"],
};
Class.scouta = {
PARENT: "genericTank",
    CONTROLLERS: ["disableOnOverride", "scaleWithMaster"],
};
Class.asha = addAura(DA, AS, 0.4, DC);
Class.scouta = addAura(AS, 0.7, 0.4, DC);
Class.tenta = addAura(HA, AS, 0.4, HC);

// orbitals
Class.PO = {
    PARENT: "genericTank",
    SHAPE: 5,
    CLEAR_ON_MASTER_UPGRADE: true,
    LABEL: "Webber orbital",
    CONTROLLERS: ['orbit'],
    FACING_TYPE: "spin",
    BODY: {FOV: 0.1},
    DRAW_HEALTH: false,
    GIVE_KILL_MESSAGE: false
};
Class.PAO = {
    PARENT: "genericTank",
    SHAPE: 5,
    CLEAR_ON_MASTER_UPGRADE: true,
    LABEL: "Silk orbital",
    CONTROLLERS: ['orbit'],
    FACING_TYPE: "spin",
    BODY: {FOV: 0.1},
    DRAW_HEALTH: false,
    GIVE_KILL_MESSAGE: false,
	TURRETS: [
		{
			POSITION: [11, 0, 0, 0, 360, 1],
			TYPE: 'autoTankGun',
		}
	]
};
Class.PDO = {
    PARENT: "genericTank",
    SHAPE: 5,
    CLEAR_ON_MASTER_UPGRADE: true,
    LABEL: "Wax orbital",
    CONTROLLERS: ['orbit'],
    FACING_TYPE: "spin",
    BODY: {FOV: 0.1},
    DRAW_HEALTH: false,
    GIVE_KILL_MESSAGE: false,
    GUNS: [
        {
            POSITION: {
                LENGTH: 6,
                WIDTH: 11,
                ASPECT: 1.3,
                X: 7
            },
            POSITION: [6, 11, 1.3, 7, 0, 180, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 1,
                WAIT_TO_CYCLE: true
            }
        }
    ]
};
Class.PBO = {
    PARENT: "genericTank",
    SHAPE: 8.5,
    CLEAR_ON_MASTER_UPGRADE: true,
    LABEL: "Bunker orbital",
    CONTROLLERS: ['orbit'],
    FACING_TYPE: "spin",
    BODY: {FOV: 0.1, HEALTH: 1.2, SHIELD: 1.4},
    DRAW_HEALTH: false,
    GIVE_KILL_MESSAGE: false
};

// minions
Class.scout = {
    PARENT: "genericTank",
    LABEL: "Scout",
    SHAPE: 5,
    CLEAR_ON_MASTER_UPGRADE: true,
    TYPE: "drone",
    DAMAGE_CLASS: 0,
    HITS_OWN_TYPE: "hard",
    FACING_TYPE: "smoothToTarget",
    BODY: {
        FOV: 0.5,
        SPEED: 3,
        ACCELERATION: 1,
        HEALTH: 5,
        SHIELD: 0,
        DAMAGE: 1.2,
        RESIST: 1,
        PENETRATION: 1,
        DENSITY: 0.4,
    },
    AI: {
        BLIND: true,
    },
    DRAW_HEALTH: false,
    CLEAR_ON_MASTER_UPGRADE: true,
    GIVE_KILL_MESSAGE: false,
    CONTROLLERS: [
        "nearestDifferentMaster",
        "canRepel",
        "mapTargetToGoal",
        "hangOutNearMaster",
    ],
	TURRETS: [
		{
			POSITION: [11, 0, 0, 0, 1, 1],
			TYPE: 'scouta',
		}
	]
};
Class.nurse = {
    PARENT: "genericTank",
    LABEL: "Nurse",
    SHAPE: 5,
    CLEAR_ON_MASTER_UPGRADE: true,
    TYPE: "drone",
    DAMAGE_CLASS: 0,
    HITS_OWN_TYPE: "hard",
    FACING_TYPE: "smoothToTarget",
    BODY: {
        FOV: 0.5,
        SPEED: 3,
        ACCELERATION: 1,
        HEALTH: 5,
        SHIELD: 0,
        DAMAGE: 1.2,
        RESIST: 1,
        PENETRATION: 1,
        DENSITY: 0.4,
    },
    AI: {
        BLIND: true,
    },
    DRAW_HEALTH: false,
    CLEAR_ON_MASTER_UPGRADE: true,
    GIVE_KILL_MESSAGE: false,
    CONTROLLERS: ["hangOutNearMaster"],
	TURRETS: [
		{
			POSITION: [11, 0, 0, 0, 1, 1],
			TYPE: 'tenta',
		}
	]
};

// Bullets
Class.explodingbullet = {
    PARENT: "bullet",
    SHAPE: 10,
    INDEPENDENT: true,
    GUNS: weaponArray(        {
            POSITION: [8, 8, 1, 0, 0, 90, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, {RANGE: 5, SPEED: 10}]),
                TYPE: ["bullet", { PERSISTS_AFTER_DEATH: true }],
                SHOOT_ON_DEATH: true,
            }
    }, 10)
};

// THESE UPGRADES WILL MAKE YOUR LIFE HELL, PROCEED ANYWAYS?
Class.hardmode = {
    PARENT: "genericTank",
    STAT_NAMES: statnames.mixed,
    UPGRADE_TOOLTIP: "WARNING THIS UPGRADE WILL MAKE YOUR LIFE HELL, PROCEED ANYWAYS?",
    LABEL: "Frisk",
    BODY: {
        ACCELERATION: base.SPEED * .1,
        SPEED: base.SPEED * .1,
        HEALTH: base.HEALTH * .1,
        DAMAGE: base.DAMAGE * .1,
        PENETRATION: base.PENETRATION * .1,
        SHIELD: base.SHIELD * .1,
        REGEN: 0.01,
        FOV: base.FOV * .5,
        PUSHABILITY: 3,
    },
	PROPS: [
		{
			POSITION: [12, 0, 0, -90, 100],
			TYPE: ['tetrahedron', {COLOR: "yellow"}],
		}
	]
};

// Tier -1 (upgrades you spawn with)
Class.node = {
    PARENT: "genericTank",
    LABEL: "Node",
    STAT_NAMES: statnames.mixed,
};
Class.base = {
    PARENT: "genericTank",
    LABEL: "Base",
    STAT_NAMES: statnames.mixed,
};
Class.trunk = {
    PARENT: "genericTank",
    LABEL: "Trunk",
    STAT_NAMES: statnames.mixed,
};

// Node upgrades
Class.mono = {
    PARENT: "node",
    LABEL: "Mono",
    UPGRADE_TOOLTIP: "barrel.",
    BODY: {
        ACCELERATION: base.ACCEL * 1,
        SPEED: base.SPEED * 1,
        HEALTH: base.HEALTH * 1,
        DAMAGE: base.DAMAGE * 1,
        PENETRATION: base.PENETRATION * 1,
        SHIELD: base.SHIELD * 1,
        REGEN: base.REGEN * 1,
        FOV: base.FOV * 1,
        DENSITY: base.DENSITY * 1,
        PUSHABILITY: 1,
        HETERO: 3,
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 18,
                WIDTH: 8,
                ASPECT: 1,
                X: 0,
                Y: 0,
                ANGLE: 0,
                DELAY: 0
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic]),
                TYPE: "bullet",
                COLOR: 16,
                LABEL: "",
                STAT_CALCULATOR: 0,
                WAIT_TO_CYCLE: false,
                AUTOFIRE: false,
                SYNCS_SKILLS: false,
                MAX_CHILDREN: 0,
                ALT_FIRE: false,
                NEGATIVE_RECOIL: false
            }
        }
    ],
    TURRETS: [],
};
Class.trappet = {
    PARENT: "node",
    LABEL: "Trappet",
    UPGRADE_TOOLTIP: "trap barrel.",
    GUNS: [
        {
            POSITION: {
                LENGTH: 15,
                WIDTH: 7
            }
        },
        {
            POSITION: {
                LENGTH: 3,
                WIDTH: 7,
                ASPECT: 1.7,
                X: 15
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap]),
                TYPE: "trap",
                STAT_CALCULATOR: "trap"
            }
        }
    ]
};
Class.shed = {
    PARENT: "node",
    LABEL: "Shed",
    UPGRADE_TOOLTIP: "drones.... you get the point.",
    BODY: {
        FOV: base.FOV * 1.1
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 6,
                WIDTH: 11,
                ASPECT: 1.3,
                X: 7
            },
            POSITION: [6, 11, 1.3, 7, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 6,
                WAIT_TO_CYCLE: true
            }
        }
    ]
};
Class.webber = {
    PARENT: "node",
    DANGER: 6,
    LABEL: "Webber",
    ANGLE: 180,
    CONTROLLERS: ["whirlwind"],
    UPGRADE_TOOLTIP: "orbitals, could be helpful.",
    AI: {
        SPEED: 2, 
    }, 
    GUNS: (() => { 
        let output = []
        for (let i = 0; i < 2; i++) { 
            output.push({ 
                POSITION: {WIDTH: 16, LENGTH: 1, DELAY: i * 0.25},
                PROPERTIES: {
                    SHOOT_SETTINGS: combineStats([g.weak]), 
                    TYPE: ["PO", {ANGLE: i * 180}], 
		    NO_LIMITATIONS: true,
                    MAX_CHILDREN: 1,   
                    AUTOFIRE: true,  
                    SYNCS_SKILLS: false,
                    WAIT_TO_CYCLE: true
                }
            }) 
        }
        return output
    })()
};
Class.shell = {
    PARENT: "smasher",
    LABEL: "Shell",
    STAT_NAMES: statnames.mixed,
    UPGRADE_TOOLTIP: "...",
    BODY: {
        SPEED: 0.3 * base.SPEED / 2,
        HEALTH: 1.2 * base.HEALTH,
        SHIELD: 1.1 * base.SHIELD,
        REGEN: 0.9 * base.REGEN,
        FOV: 0.9 * base.FOV,
        DENSITY: 1.2 * base.DENSITY,
        PUSHABILITY: 0.9,
          }
};
Class.node.UPGRADES_TIER_0 = ["mono", "trappet", "shed", "webber", "shell"]

// Base upgrades
Class.ash = {
    PARENT: "base",
    LABEL: "Ash",
    UPGRADE_TOOLTIP: "AoE aura that deals damage to any enemy.",
	TURRETS: [
		{
			POSITION: [11, 0, 0, 0, 1, 1],
			TYPE: 'asha',
		}
	]
};
Class.tent = {
    PARENT: "base",
    LABEL: "Tent",
    UPGRADE_TOOLTIP: "AoE aura that heals any teammate.",
	TURRETS: [
		{
			POSITION: [11, 0, 0, 0, 1, 1],
			TYPE: 'tenta',
		}
	]
};
Class.automatic = {
    PARENT: "base",
    LABEL: "Automatic",
    UPGRADE_TOOLTIP: "a auto turret, very handy!",
	TURRETS: [
		{
			POSITION: [10, 0, 0, 0, 360, 1],
			TYPE: 'autoTankGun',
		}
	]
};
Class.shelter = {
    PARENT: "base",
    LABEL: "Shelter",
    UPGRADE_TOOLTIP: "more tanky, but your slower, lower FoV & you regen slower.",
    BODY: {
        SPEED: 0.3 * base.SPEED,
        HEALTH: 1.2 * base.HEALTH,
        SHIELD: 1.1 * base.SHIELD,
        REGEN: 0.9 * base.REGEN,
        FOV: 0.9 * base.FOV,
        DENSITY: 1.2 * base.DENSITY,
        PUSHABILITY: 0.9,
},
	TURRETS: [
		{
			POSITION: [11, 0, 0, 0, 0, 1],
			TYPE: 'smasher',
		}
	]
};

Class.familiarupg = {
    PARENT: "base", LABEL: "Dobloons", UPGRADE_TOOLTIP: "oddly familiar...",
    GUNS: weaponArray({POSITION: [8, 7, 1, 8, 0, 90, 0], PROPERTIES: {SHOOT_SETTINGS: combineStats([g.basic, {reload: 0.8}]), TYPE: "bullet",}}, 2)
};
Class.base.UPGRADES_TIER_0 = ["ash", "tent", "automatic", "shelter", "familiarupg", "hardmode"]

// Trunk upgrades
Class.motor = {
    PARENT: "trunk",
    LABEL: "Motor",
    UPGRADE_TOOLTIP: "a barrel that pushes you forward, helpful if your sluggish.",
    BODY: {SPEED: 1.2 * base.SPEED},
    GUNS: [
        {
            POSITION: [16, 9, 0.6, 0, 0, tr, 0.1],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([{recoil: 1.4, reload: 4, damage: 0.1, range: 0.3}]),
                TYPE: "bullet",
                AUTOFIRE: true,
                LABEL: "thruster",
            },
        },
    ],
};
Class.sassembler = {
    PARENT: "trunk",
    LABEL: "Boat",
    UPGRADE_TOOLTIP: "a swarm barrel, there's not much to say about it.",
    GUNS: [
        {
            POSITION: [7, 7.5, 0.6, 7, 0, tr, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.swarm]),
                TYPE: "swarm",
                AUTOFIRE: true,
                STAT_CALCULATOR: "swarm",
            },
        },
    ]
};
Class.scouter = {
    PARENT: "trunk",
    LABEL: "Scouter",
    UPGRADE_TOOLTIP: "get a rammer minion with a damage aura",
    GUNS: [
        {
            POSITION: [4.5, 8, 1.1, 10.5, 0, 180, 0],
        },
        {
            POSITION: [2, 10, 1.1, 15, 0, 180, 0],
            PROPERTIES: {
                MAX_CHILDREN: 2,
                SHOOT_SETTINGS: combineStats([g.weak]),
                TYPE: "scout",
		NO_LIMITATIONS: true,
                STAT_CALCULATOR: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
            },
        },
        {
            POSITION: [11.5, 10, 1, 0, 0, 180, 0],
        },
    ],
};
Class.doctor = {
    PARENT: "trunk",
    LABEL: "Doctor",
    UPGRADE_TOOLTIP: "get a minion that stays near you that heals teammates with a heal aura!",
    GUNS: [
        {
            POSITION: [4.5, 8, 1.1, 10.5, 0, 180, 0],
        },
        {
            POSITION: [2, 10, 1.1, 15, 0, 180, 0],
            PROPERTIES: {
                MAX_CHILDREN: 2,
                SHOOT_SETTINGS: combineStats([g.weak]),
                TYPE: "nurse",
		NO_LIMITATIONS: true,
                STAT_CALCULATOR: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
            },
        },
        {
            POSITION: [11.5, 10, 1, 0, 0, 180, 0],
        },
    ],
};
Class.armor = {
    PARENT: "shelter",
    LABEL: "Armor",
    UPGRADE_TOOLTIP: "same as shelter, allowing you to tank even more hits.",
	TURRETS: [
		{
			POSITION: [12, -8, 0, 0, 0, 0],
			TYPE: ['smasher', {COLOR: "gray"}],
		}
	]
};
Class.trunk.UPGRADES_TIER_0 = ["motor", "sassembler", "scouter", "doctor", "armor"]

// Webber upgrades
Class.clay = {
    PARENT: "node",
    DANGER: 6,
    LABEL: "Clay",
    UPGRADE_TOOLTIP: "2 more orbitals.",
    ANGLE: 90,
    CONTROLLERS: ["whirlwind"],
    AI: {
        SPEED: 2, 
    }, 
    GUNS: (() => { 
        let output = []
        for (let i = 0; i < 4; i++) { 
            output.push({ 
                POSITION: {WIDTH: 16, LENGTH: 1, DELAY: i * 0.25},
                PROPERTIES: {
                    SHOOT_SETTINGS: combineStats([g.weak]), 
                    TYPE: ["PO", {ANGLE: i * 90}], 
		    NO_LIMITATIONS: true,
                    MAX_CHILDREN: 1,   
                    AUTOFIRE: true,  
                    SYNCS_SKILLS: false,
                    WAIT_TO_CYCLE: true
                }
            }) 
        }
        return output
    })()
};
Class.silk = {
    PARENT: "node",
    DANGER: 6,
    LABEL: "Silk",
    ANGLE: 180,
    CONTROLLERS: ["whirlwind"],
    UPGRADE_TOOLTIP: "the orbitals now have auto turrets.",
    AI: {
        SPEED: 2, 
    }, 
    GUNS: (() => { 
        let output = []
        for (let i = 0; i < 2; i++) { 
            output.push({ 
                POSITION: {WIDTH: 16, LENGTH: 1, DELAY: i * 0.25},
                PROPERTIES: {
                    SHOOT_SETTINGS: combineStats([g.weak]), 
                    TYPE: ["PAO", {ANGLE: i * 180}], 
		    NO_LIMITATIONS: true,
                    MAX_CHILDREN: 1,   
                    AUTOFIRE: true,  
                    SYNCS_SKILLS: false,
                    WAIT_TO_CYCLE: true
                }
            }) 
        }
        return output
    })()
};
Class.wax = {
    PARENT: "node",
    DANGER: 6,
    LABEL: "Wax",
    ANGLE: 180,
    CONTROLLERS: ["whirlwind"],
    UPGRADE_TOOLTIP: "the orbitals now have a drone barrel, but can only spawn 1 drone...",
    AI: {
        SPEED: 2, 
    }, 
    GUNS: (() => { 
        let output = []
        for (let i = 0; i < 2; i++) { 
            output.push({ 
                POSITION: {WIDTH: 16, LENGTH: 1, DELAY: i * 0.25},
                PROPERTIES: {
                    SHOOT_SETTINGS: combineStats([g.weak]), 
                    TYPE: ["PDO", {ANGLE: i * 180}], 
		    NO_LIMITATIONS: true,
                    MAX_CHILDREN: 1,   
                    AUTOFIRE: true,  
                    SYNCS_SKILLS: false,
                    WAIT_TO_CYCLE: true
                }
            }) 
        }
        return output
    })()
};
Class.webber.UPGRADES_TIER_1 = ["clay", "silk", "wax"]

// Clay upgrades
Class.brick = {
    PARENT: "node",
    DANGER: 8,
    LABEL: "Brick",
    ANGLE: 45,
    CONTROLLERS: ["whirlwind"],
    UPGRADE_TOOLTIP: "4 more orbitals.",
    AI: {
        SPEED: 2, 
    }, 
    GUNS: (() => { 
        let output = []
        for (let i = 0; i < 8; i++) { 
            output.push({ 
                POSITION: {WIDTH: 16, LENGTH: 1, DELAY: i * 0.25},
                PROPERTIES: {
                    SHOOT_SETTINGS: combineStats([g.weak]), 
                    TYPE: ["PO", {ANGLE: i * 45}], 
		    NO_LIMITATIONS: true,
                    MAX_CHILDREN: 1,   
                    AUTOFIRE: true,  
                    SYNCS_SKILLS: false,
                    WAIT_TO_CYCLE: true
                }
            }) 
        }
        return output
    })()
};
Class.clay.UPGRADES_TIER_2 = ["brick"]

// Brick upgrades
Class.bunker = {
    PARENT: "node",
    DANGER: 8,
    LABEL: "Bunker",
    ANGLE: 45,
    CONTROLLERS: ["whirlwind"],
    UPGRADE_TOOLTIP: "somewhat tanky orbitals",
    AI: {
        SPEED: 2, 
    }, 
    GUNS: (() => { 
        let output = []
        for (let i = 0; i < 8; i++) { 
            output.push({ 
                POSITION: {WIDTH: 16, LENGTH: 1, DELAY: i * 0.25},
                PROPERTIES: {
                    SHOOT_SETTINGS: combineStats([g.basic, g.destroyer, {size: 1.6, speed: 0.5}]), 
                    TYPE: ["PBO", {ANGLE: i * 45}], 
		    NO_LIMITATIONS: true,
                    MAX_CHILDREN: 1,   
                    AUTOFIRE: true,  
                    SYNCS_SKILLS: false,
                    WAIT_TO_CYCLE: true
                }
            }) 
        }
        return output
    })()
};
Class.brick.UPGRADES_TIER_3 = ["bunker"]

// Shed upgrades
Class.garage = {
    PARENT: "shed",
    LABEL: "Garage",
    UPGRADE_TOOLTIP: "another drone barrel, you can now spawn 8 drones.",
    GUNS: [
        {
            POSITION: [9, 8, 1.3, 7, 0, 0, .5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 4,
                WAIT_TO_CYCLE: true
            }
        },
        {
            POSITION: [6, 11, 1.3, 7, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 4,
                WAIT_TO_CYCLE: true
            }
        }
    ]
};
Class.cancer = {
    PARENT: "base",
    LABEL: "Cancer",
    DANGER: 6,
    NECRO: true,
    SHAPE: 4,
    UPGRADE_TOOLTIP: "you now spawn 7 necro drones, but they are weak...",
    BODY: {
        SPEED: base.SPEED * 0.9,
        FOV: base.FOV * 1.1,
    },
    MAX_CHILDREN: 7,
    GUNS: [
     {
        POSITION: [5.25, 12, 1.2, 9, 0, 0, 0],
        PROPERTIES: {
            SHOOT_SETTINGS: combineStats([g.drone, g.sunchip, {reload: 0.8}]),
            TYPE: "sunchip",
            AUTOFIRE: true,
            MAX_CHILDREN: 7,
            SYNCS_SKILLS: true,
            STAT_CALCULATOR: "necro",
            WAIT_TO_CYCLE: true,
            DELAY_SPAWN: false,
        }
    }
]
};
Class.shed.UPGRADES_TIER_1 = ["garage", "cancer"]

// Mono Upgrades
Class.ssingle = {
    PARENT: "base",
    LABEL: "single",
    UPGRADE_TOOLTIP: "stronger barrel, but more reload time.",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder]),
                TYPE: "bullet"
            }
        }
    ]
};
Class.duo = {
    PARENT: "node",
    LABEL : "Duo",
    UPGRADE_TOOLTIP: "another barrel.",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: 5.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: -5.5,
                DELAY: 0.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin]),
                TYPE: "bullet"
            }
        }
    ] 
};
Class.autogun = {
    PARENT: "base",
    LABEL: "Autogun",
    UPGRADE_TOOLTIP: "the barrel is now a turret.",
	TURRETS: [
		{
			POSITION: [10, 8.5, 0, 0, 90, 0],
			TYPE: 'autoTankGun',
		}
	]
};
Class.mono.UPGRADES_TIER_1 = ["ssingle", "duo", "autogun"]

// shelter uprgades
Class.minitank = {
    PARENT: "trunk",
    LABEL: "Minitank",
    UPGRADE_TOOLTIP: "higher hp & shield, lower FoV, and more sluggish",
    BODY: {
        SPEED: 0.28 * base.SPEED,
        HEALTH: 1.4 * base.HEALTH,
        SHIELD: 1.2 * base.SHIELD,
        REGEN: 0.87 * base.REGEN,
        FOV: 0.87 * base.FOV,
        DENSITY: 1.3 * base.DENSITY,
        PUSHABILITY: 0.8,
},
	TURRETS: [
		{
			POSITION: [11.5, 0, 0, 0, 0, 1],
			TYPE: 'megaSmasher',
		}
	]
};
Class.shelter.UPGRADES_TIER_1 = ["minitank"]

// Cancer upgrades
Class.tumor = {
    PARENT: "genericTank",
    LABEL: "Tumor",
    DANGER: 6,
    NECRO: true,
    SHAPE: 4,
    STAT_NAMES: statnames.mixed,
    UPGRADE_TOOLTIP: "MOAR NECRO DRONSSSS",
    BODY: {
        SPEED: base.SPEED * 0.9,
        FOV: base.FOV * 1.1,
    },
    GUNS: [
        {
            POSITION: [7.25, 10, 1.2, 9, 0, 0, .5],
            PROPERTIES: {
            SHOOT_SETTINGS: combineStats([g.drone, g.sunchip, {reload: 0.8}]),
            TYPE: "sunchip",
            AUTOFIRE: true,
            MAX_CHILDREN: 7,
            SYNCS_SKILLS: true,
            STAT_CALCULATOR: "necro",
            WAIT_TO_CYCLE: true,
            DELAY_SPAWN: false,
            }
        },
        {
            POSITION: [5.25, 12, 1.2, 9, 0, 0, 0],
            PROPERTIES: {
            SHOOT_SETTINGS: combineStats([g.drone, g.sunchip, {reload: 0.8}]),
            TYPE: "sunchip",
            AUTOFIRE: true,
            MAX_CHILDREN: 7,
            SYNCS_SKILLS: true,
            STAT_CALCULATOR: "necro",
            WAIT_TO_CYCLE: true,
            DELAY_SPAWN: false,
            }
        }
    ]
};
Class.cancer.UPGRADES_TIER_2 = ["tumor"]
// tumor also upgrades from garage for reasons.
Class.garage.UPGRADES_TIER_2 = ["tumor"]

// Minitank upgrades
Class.tank = {
    PARENT: "base",
    LABEL: "Tank",
    UPGRADE_TOOLTIP: "you get the point by now.",
    BODY: {
        SPEED: 0.2 * base.SPEED / 2,
        HEALTH: 1.6 * base.HEALTH,
        SHIELD: 1.4 * base.SHIELD,
        REGEN: 0.8 * base.REGEN,
        FOV: 0.8 * base.FOV,
        DENSITY: 1.4 * base.DENSITY,
        PUSHABILITY: 0.7,
},
	TURRETS: [
		{
			POSITION: [12, 0, 0, 0, 0, 1],
			TYPE: 'megaSmasher',
		}
	]
};
Class.warden = {
    PARENT: "minitank",
    LABEL: "Warden",
    UPGRADE_TOOLTIP: "you now have a auto turret, quite handy.",
	TURRETS: [
		{
			POSITION: [11.5, 0, 0, 0, 0, 1],
			TYPE: 'megaSmasher',
		},
		{
			POSITION: [10, 0, 0, 0, 360, 2],
			TYPE: 'autoTankGun',
		}
	]
};
Class.minitank.UPGRADES_TIER_2 = ["tank", "warden"]
Class.automatic.UPGRADES_TIER_2 = ["warden"]

// Tent & Ash Upgrades
Class.fort = {
    PARENT: "base",
    LABEL: "Fort",
    UPGRADE_TOOLTIP: "Let's team up in a fortress.",
	TURRETS: [
		{
			POSITION: [12, 0, 0, 0, 0, 1],
			TYPE: 'asha',
		},
		{
			POSITION: [12, 0, 0, 0, 0, 1],
			TYPE: 'tenta',
		}
	]
};
Class.ash.UPGRADES_TIER_1 = ["fort"]
Class.tent.UPGRADES_TIER_1 = ["fort"]

// Motor upgrades
Class.boiler = {
    PARENT: "trunk",
    LABEL: "Boiler",
    UPGRADE_TOOLTIP: "more recoil & stuff",
    BODY: {SPEED: 1.4 * base.SPEED},
    GUNS: [
        {
            POSITION: [16, 12, 0.6, 0, 0, tr, 0.1],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([{recoil: 2.4, reload: 3.7, damage: 0.2, range: 0.3, size: 0.6}]),
                TYPE: "bullet",
                AUTOFIRE: true,
                LABEL: "thruster",
            },
        },
    ],
};
Class.motor.UPGRADES_TIER_1 = ["boiler"]

// Duo Upgrades
Class.trio = {
    PARENT: "triplet",
    LABEL : "Trio",
    STAT_NAMES: statnames.mixed,
    UPGRADE_TOOLTIP: "yet another barrel.",
    GUNS: [
        {
            POSITION: [18, 8, 1, 0, 5, 0, 0.5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [18, 8, 1, 0, -5, 0, 0.5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 10, 1, 0, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic]),
                TYPE: "bullet"
            }
        }
    ]
};
Class.puncher = {
    PARENT: "ssingle",
    LABEL : "puncher",
    UPGRADE_TOOLTIP: "dear god...",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12,
                Y: 4,
                ANGLE: 15.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12,
                Y: -4,
                ANGLE: -15.5,
                DELAY: 0.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder]),
                TYPE: "bullet"
            }
        }
    ] 
};
Class.builder = {
    PARENT: "node",
    LABEL : "Builder",
    LEVEL: 45,
    UPGRADE_TOOLTIP: "2 trap barrels, just wait until we get to 6.",
    GUNS: [
        {
            POSITION: {
                LENGTH: 15,
                WIDTH: 7,
                Y: 5.5,
                ANGLE: 5,
            }
        },
        {
            POSITION: {
                LENGTH: 15,
                WIDTH: 7,
                Y: -5.5,
                ANGLE: -5,
            }
        },
        {
            POSITION: {
                LENGTH: 3,
                WIDTH: 7,
                ASPECT: 1.7,
                Y: 5.5,
                DELAY: 0.5,
                ANGLE: 5,
                X: 15
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap]),
                TYPE: "trap",
                STAT_CALCULATOR: "trap"
            }
        },
        {
            POSITION: {
                LENGTH: 3,
                WIDTH: 7,
                ASPECT: 1.7,
                Y: -5.5,
                ANGLE: -5,
                X: 15
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap]),
                TYPE: "trap",
                STAT_CALCULATOR: "trap"
            }
        }
    ] 
};
Class.duo.UPGRADES_TIER_1 = ["trio", "puncher", "builder"]

// Boat upgrades
Class.assembler = {
    PARENT: "trunk",
    LABEL: "Assembler",
    UPGRADE_TOOLTIP: "oh look, its another ''swarm barrel''!",
    GUNS: [
        {
            POSITION: [7, 7.5, 0.6, 6, -4.5, tr, 0.5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.swarm]),
                TYPE: "swarm",
                AUTOFIRE: true,
                STAT_CALCULATOR: "swarm",
            },
        },
        {
            POSITION: [7, 7.5, 0.6, 6, 4.5, tr, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.swarm]),
                TYPE: "swarm",
                AUTOFIRE: true,
                STAT_CALCULATOR: "swarm",
            },
        },
    ]
};
Class.sassembler.UPGRADES_TIER_1 = ["assembler"]

// Shell upgrades
Class.splinter = {
    PARENT: "spike",
    LABEL: "Splinter",
    STAT_NAMES: statnames.mixed,
    UPGRADE_TOOLTIP: "...",
    BODY: {
        SPEED: 0.8 * base.SPEED,
        DAMAGE: 1.1 * base.DAMAGE,
        HEALTH: 1.2 * base.HEALTH,
        SHIELD: 1.1 * base.SHIELD,
        REGEN: 0.9 * base.REGEN,
        FOV: base.FOV * 0.9,
        DENSITY: 1.2 * base.DENSITY,
        PUSHABILITY: 0.9 * base.PUSHABILITY,
          }
};
Class.shell.UPGRADES_TIER_1 = ["splinter"]

// Trappet upgrades
Class.buildet = {
    PARENT: "builder",
    LABEL: "Buildet",
    UPGRADE_TOOLTIP: "you now shoot SQUARE traps, a bit more tanky. (i think)",
};
Class.trappet.UPGRADES_TIER_1 =["buildet"]

// Single upgrades
Class.mike = {
    PARENT: "genericTank",
    LABEL : "MIKE",
    UPGRADE_TOOLTIP: "explosive bullets...",
    GUNS: [
        {
            POSITION: {
                LENGTH: 25,
                WIDTH: 5,
                ASPECT: 2,
                X: 0,
                Y: 0,
                ANGLE: 0,
                DELAY: 0
            },
        },
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 14
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, {SIZE: 0.5}]),
                TYPE: "explodingbullet"
            }
        }
    ] 
};
Class.ssingle.UPGRADES_TIER_2 = ["mike", "puncher"]

// Puncher upgrades
Class.slammer = {
    PARENT: "triplet",
    LABEL: "Slammer",
    STAT_NAMES: statnames.mixed,
    UPGRADE_TOOLTIP: "there's more.",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12,
                Y: -4,
                ANGLE: -11,
                DELAY: 0.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12,
                Y: 4,
                ANGLE: 11,
                DELAY: 0.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder]),
                TYPE: "bullet"
            }
        }
    ]
};
Class.puncher.UPGRADES_TIER_3 = ["slammer"]

// Armor upgrades
Class.chains = {
    PARENT: "minitank",
    LABEL: "Chains",
    UPGRADE_TOOLTIP: "couriosity killed the cat.",
	TURRETS: [
		{
			POSITION: [12, -8, 0, 0, 0, 0],
			TYPE: ['megaSmasher', {COLOR: "gray"}],
		}
	]
};
Class.armor.UPGRADES_TIER_1 = ["chains"]

// Chains upgades
Class.iron = {
    PARENT: "minitank",
    LABEL: "Iron",
    UPGRADE_TOOLTIP: "couriosity killed the c",
	TURRETS: [
		{
			POSITION: [12, -8, 0, 0, 0, 0],
			TYPE: ['megaSmasher', {COLOR: "gray"}],
		}
	]
};
Class.chains.UPGRADES_TIER_2 = ["iron"]

// Ascended Upgrades
Class.genericTriNought = {
    PARENT: "genericTank",
    LABEL: "TriNought",
    SHAPE: 3.5,
    COLOR: "egg",
    SIZE: 14,
    LEVEL: 75,
}
Class.TriNoughtProp = {
    PARENT: "genericTank",
    SHAPE: "M0 0 .7854 1.3602.7853-1.3603Z",
    COLOR: "egg"
}
Class.TNBa1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Basic",
    GUNS: [
        {
            POSITION: {
                LENGTH: 18,
                WIDTH: 8,
                ASPECT: 1,
                ANGLE: 0
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNBa2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Basic",
    GUNS: [
        {
            POSITION: {
                LENGTH: 18,
                WIDTH: 8,
                ASPECT: 1,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNBa3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Basic",
    GUNS: [
        {
            POSITION: {
                LENGTH: 18,
                WIDTH: 8,
                ASPECT: 1,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNDi1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Director",
    BODY: {
        FOV: base.FOV * 1.1
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 6,
                WIDTH: 11,
                ASPECT: 1.3,
                X: 7
            },
            POSITION: [6, 11, 1.3, 7, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone, g.flankGuard]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 6,
                WAIT_TO_CYCLE: true
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNDi2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Director",
    BODY: {
        FOV: base.FOV * 1.1
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 6,
                WIDTH: 11,
                ASPECT: 1.3,
                X: 7,
                ANGLE: 120
            },
            POSITION: [6, 11, 1.3, 7, 0, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone, g.flankGuard]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 6,
                WAIT_TO_CYCLE: true
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNDi3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Director",
    BODY: {
        FOV: base.FOV * 1.1
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 6,
                WIDTH: 11,
                ASPECT: 1.3,
                X: 7,
                ANGLE: -120
            },
            POSITION: [6, 11, 1.3, 7, 0, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.drone, g.flankGuard]),
                TYPE: "drone",
                AUTOFIRE: true,
                SYNCS_SKILLS: true,
                STAT_CALCULATOR: "drone",
                MAX_CHILDREN: 6,
                WAIT_TO_CYCLE: true
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNMa1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Machine",
    GUNS: [
        {
            POSITION: {
                LENGTH: 12,
                WIDTH: 10,
                ASPECT: 1.4,
                X: 8
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.machineGun, g.flankGuard, { size: 0.92 }]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNMa2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Machine",
    GUNS: [
        {
            POSITION: {
                LENGTH: 12,
                WIDTH: 10,
                ASPECT: 1.4,
                X: 8,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.machineGun, g.flankGuard, { size: 0.92 }]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNMa3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Machine",
    GUNS: [
        {
            POSITION: {
                LENGTH: 12,
                WIDTH: 10,
                ASPECT: 1.4,
                X: 8,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.machineGun, g.flankGuard, { size: 0.92 }]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNPo1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Pounder",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNPo2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Pounder",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNPo3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Pounder",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20.5,
                WIDTH: 12,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNSn1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Sniper",
    BODY: {
        FOV: 1.2 * base.FOV
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 24,
                WIDTH: 8.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNSn2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Sniper",
    BODY: {
        FOV: 1.2 * base.FOV
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 24,
                WIDTH: 8.5,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNSn3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Sniper",
    BODY: {
        FOV: 1.2 * base.FOV
    },
    GUNS: [
        {
            POSITION: {
                LENGTH: 24,
                WIDTH: 8.5,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNTr1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Trapper",
    GUNS: [
        {
            POSITION: {
                LENGTH: 15,
                WIDTH: 7
            }
        },
        {
            POSITION: {
                LENGTH: 3,
                WIDTH: 7,
                ASPECT: 1.7,
                X: 15
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap, g.flankGuard]),
                TYPE: "trap",
                STAT_CALCULATOR: "trap"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNTr2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Trapper",
    GUNS: [
        {
            POSITION: {
                LENGTH: 15,
                WIDTH: 7,
                ANGLE: 120
            }
        },
        {
            POSITION: {
                LENGTH: 3,
                WIDTH: 7,
                ASPECT: 1.7,
                X: 15,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap, g.flankGuard]),
                TYPE: "trap",
                STAT_CALCULATOR: "trap"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNTr3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Trapper",
    GUNS: [
        {
            POSITION: {
                LENGTH: 15,
                WIDTH: 7,
                ANGLE: -120
            }
        },
        {
            POSITION: {
                LENGTH: 3,
                WIDTH: 7,
                ASPECT: 1.7,
                X: 15,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap, g.flankGuard]),
                TYPE: "trap",
                STAT_CALCULATOR: "trap"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNTw1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Twin",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: 5.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: -5.5,
                DELAY: 0.5
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNTw2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Twin",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: 5.5,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.flankGuard]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: -5.5,
                DELAY: 0.5,
                ANGLE: 120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNTw3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Twin",
    GUNS: [
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: 5.5,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.flankGuard]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: {
                LENGTH: 20,
                WIDTH: 8,
                Y: -5.5,
                DELAY: 0.5,
                ANGLE: -120
            },
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.flankGuard]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNAss1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Assassin",
    BODY: {
        SPEED: 0.85 * base.SPEED,
        FOV: 1.4 * base.FOV
    },
    GUNS: [
        {
            POSITION: [27, 8, 1, 0, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.assassin]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [5, 8, -1.4, 8, 0, 0, 0]
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNAss2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Assassin",
    BODY: {
        SPEED: 0.85 * base.SPEED,
        FOV: 1.4 * base.FOV
    },
    GUNS: [
        {
            POSITION: [27, 8, 1, 0, 0, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.assassin]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [5, 8, -1.4, 8, 0, 120, 0]
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNAss3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Assassin",
    BODY: {
        SPEED: 0.85 * base.SPEED,
        FOV: 1.4 * base.FOV
    },
    GUNS: [
        {
            POSITION: [27, 8, 1, 0, 0, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.assassin]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [5, 8, -1.4, 8, 0, -120, 0]
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNGun1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Gunner",
    GUNS: [
        {
            POSITION: [12, 3.5, 1, 0, 7.25, 0, 0.5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [12, 3.5, 1, 0, -7.25, 0, 0.75],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 3.5, 1, 0, 3.75, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 3.5, 1, 0, -3.75, 0, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNGun2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Gunner",
    GUNS: [
        {
            POSITION: [12, 3.5, 1, 0, 7.25, 120, 0.5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [12, 3.5, 1, 0, -7.25, 120, 0.75],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 3.5, 1, 0, 3.75, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 3.5, 1, 0, -3.75, 120, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNGun3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Gunner",
    GUNS: [
        {
            POSITION: [12, 3.5, 1, 0, 7.25, -120, 0.5],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [12, 3.5, 1, 0, -7.25, -120, 0.75],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 3.5, 1, 0, 3.75, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [16, 3.5, 1, 0, -3.75, -120, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.twin, g.gunner, { speed: 1.2 }]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNHun1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Hunter",
    BODY: {
        SPEED: base.SPEED * 0.9,
        FOV: base.FOV * 1.25
    },
    CONTROLLERS: ["zoom"],
    TOOLTIP: "Hold right click to zoom.",
    GUNS: [
        {
            POSITION: [24, 8, 1, 0, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.hunter, g.hunterSecondary]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [21, 12, 1, 0, 0, 0, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.hunter]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNHun2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Hunter",
    BODY: {
        SPEED: base.SPEED * 0.9,
        FOV: base.FOV * 1.25
    },
    CONTROLLERS: ["zoom"],
    TOOLTIP: "Hold right click to zoom.",
    GUNS: [
        {
            POSITION: [24, 8, 1, 0, 0, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.hunter, g.hunterSecondary]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [21, 12, 1, 0, 0, 120, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.hunter]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNHun3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Hunter",
    BODY: {
        SPEED: base.SPEED * 0.9,
        FOV: base.FOV * 1.25
    },
    CONTROLLERS: ["zoom"],
    TOOLTIP: "Hold right click to zoom.",
    GUNS: [
        {
            POSITION: [24, 8, 1, 0, 0, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.hunter, g.hunterSecondary]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [21, 12, 1, 0, 0, -120, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.sniper, g.hunter]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNMin1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Minigun",
    BODY: {
        FOV: base.FOV * 1.2
    },
    GUNS: [
        {
            POSITION: [21, 8, 1, 0, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [19, 8, 1, 0, 0, 0, 1/3],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [17, 8, 1, 0, 0, 0, 2/3],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNMin2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Minigun",
    BODY: {
        FOV: base.FOV * 1.2
    },
    GUNS: [
        {
            POSITION: [21, 8, 1, 0, 0, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [19, 8, 1, 0, 0, 120, 1/3],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [17, 8, 1, 0, 0, 120, 2/3],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNMin3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Minigun",
    BODY: {
        FOV: base.FOV * 1.2
    },
    GUNS: [
        {
            POSITION: [21, 8, 1, 0, 0, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [19, 8, 1, 0, 0, -120, 1/3],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        },
        {
            POSITION: [17, 8, 1, 0, 0, -120, 2/3],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.minigun]),
                TYPE: "bullet"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNArt1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Artillery",
    GUNS: [
        {
            POSITION: [17, 3, 1, 0, -6, -7, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pelleter, g.artillery]),
                TYPE: "bullet",
                LABEL: "Secondary",
            },
        },
        {
            POSITION: [17, 3, 1, 0, 6, 7, 0.75],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pelleter, g.artillery]),
                TYPE: "bullet",
                LABEL: "Secondary",
            },
        },
        {
            POSITION: [19, 12, 1, 0, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, g.artillery]),
                TYPE: "bullet",
                LABEL: "Heavy",
            },
        },
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNArt2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Artillery",
    GUNS: [
        {
            POSITION: [17, 3, 1, 0, -6, 113, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pelleter, g.artillery]),
                TYPE: "bullet",
                LABEL: "Secondary",
            },
        },
        {
            POSITION: [17, 3, 1, 0, 6, 127, 0.75],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pelleter, g.artillery]),
                TYPE: "bullet",
                LABEL: "Secondary",
            },
        },
        {
            POSITION: [19, 12, 1, 0, 0, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, g.artillery]),
                TYPE: "bullet",
                LABEL: "Heavy",
            },
        },
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNArt3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Artillery",
    GUNS: [
        {
            POSITION: [17, 3, 1, 0, -6, -127, 0.25],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pelleter, g.artillery]),
                TYPE: "bullet",
                LABEL: "Secondary",
            },
        },
        {
            POSITION: [17, 3, 1, 0, 6, -113, 0.75],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pelleter, g.artillery]),
                TYPE: "bullet",
                LABEL: "Secondary",
            },
        },
        {
            POSITION: [19, 12, 1, 0, 0, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.basic, g.pounder, g.artillery]),
                TYPE: "bullet",
                LABEL: "Heavy",
            },
        },
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNBui1 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Builder",
    BODY: {
        SPEED: 0.8 * base.SPEED,
        FOV: 1.15 * base.FOV
    },
    GUNS: [
        {
            POSITION: [18, 12, 1, 0, 0, 0, 0],
        },
        {
            POSITION: [2, 12, 1.1, 18, 0, 0, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap, g.setTrap]),
                TYPE: "setTrap",
                STAT_CALCULATOR: "block"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 0, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNBui2 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Builder",
    BODY: {
        SPEED: 0.8 * base.SPEED,
        FOV: 1.15 * base.FOV
    },
    GUNS: [
        {
            POSITION: [18, 12, 1, 0, 0, 120, 0],
        },
        {
            POSITION: [2, 12, 1.1, 18, 0, 120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap, g.setTrap]),
                TYPE: "setTrap",
                STAT_CALCULATOR: "block"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, 120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.TNBui3 = {
    PARENT: "genericTriNought",
    SHAPE: 0.1,
    LABEL: "Builder",
    BODY: {
        SPEED: 0.8 * base.SPEED,
        FOV: 1.15 * base.FOV
    },
    GUNS: [
        {
            POSITION: [18, 12, 1, 0, 0, -120, 0],
        },
        {
            POSITION: [2, 12, 1.1, 18, 0, -120, 0],
            PROPERTIES: {
                SHOOT_SETTINGS: combineStats([g.trap, g.setTrap]),
                TYPE: "setTrap",
                STAT_CALCULATOR: "block"
            }
        }
    ],
    PROPS: [{POSITION: [20, 0, 0, -120, 1],
         TYPE: "TriNoughtProp"}],
}
Class.addons.UPGRADES_TIER_0.push(["TNBa1", "TNBa2", "TNBa3"])
Class.TNBa1.UPGRADES_TIER_0 = ["TNDi1", "TNMa1", "TNPo1", "TNSn1", "TNTr1", "TNTw1"]
Class.TNBa2.UPGRADES_TIER_0 = ["TNDi2", "TNMa2", "TNPo2", "TNSn2", "TNTr2", "TNTw2"]
Class.TNBa3.UPGRADES_TIER_0 = ["TNDi3", "TNMa3", "TNPo3", "TNSn3", "TNTr3", "TNTw3"]
Class.TNMa1.UPGRADES_TIER_1 = ["TNArt1", "TNMin1", "TNGun1"]
Class.TNMa2.UPGRADES_TIER_1 = ["TNArt2", "TNMin2", "TNGun2"]
Class.TNMa3.UPGRADES_TIER_1 = ["TNArt3", "TNMin3", "TNGun3"]
Class.TNPo1.UPGRADES_TIER_1 = ["TNArt1", "TNBui1"]
Class.TNPo2.UPGRADES_TIER_1 = ["TNArt2", "TNBui2"]
Class.TNPo3.UPGRADES_TIER_1 = ["TNArt3", "TNBui3"]
Class.TNSn1.UPGRADES_TIER_1 = ["TNAss1", "TNHun1", "TNMin1"]
Class.TNSn2.UPGRADES_TIER_1 = ["TNAss2", "TNHun2", "TNMin2"]
Class.TNSn3.UPGRADES_TIER_1 = ["TNAss3", "TNHun3", "TNMin3"]
Class.TNTw1.UPGRADES_TIER_1 = ["TNGun1"]
Class.TNTw2.UPGRADES_TIER_1 = ["TNGun2"]
Class.TNTw3.UPGRADES_TIER_1 = ["TNGun3"]
Class.TNTr1.UPGRADES_TIER_1 = ["TNBui1"]
Class.TNTr2.UPGRADES_TIER_1 = ["TNBui2"]
Class.TNTr3.UPGRADES_TIER_1 = ["TNBui3"]