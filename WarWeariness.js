"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarWearinessRegistry = exports.WarWeariness = void 0;
const DataObject_1 = require("@civ-clone/core-data-object/DataObject");
const EntityRegistry_1 = require("@civ-clone/core-registry/EntityRegistry");
/** How weary `player`'s people are of war with `rival`, in points: fewer than none while they're rallied to it. */
class WarWeariness extends DataObject_1.default {
    constructor(player, rival) {
        super();
        this._points = 0;
        this._player = player;
        this._rival = rival;
        this.addKey('player', 'points', 'rival');
    }
    add(points) {
        this._points += points;
    }
    player() {
        return this._player;
    }
    points() {
        return this._points;
    }
    rival() {
        return this._rival;
    }
    set(points) {
        this._points = points;
    }
}
exports.WarWeariness = WarWeariness;
class WarWearinessRegistry extends EntityRegistry_1.default {
    constructor() {
        super(WarWeariness);
        this._byPlayer = this.index((weariness) => weariness.player());
    }
    getByPlayer(player) {
        return [...this._byPlayer.get(player)];
    }
    /** How weary `player`'s people are of war with `rival`: none, if nothing has wearied them. */
    pointsOf(player, rival) {
        var _a, _b;
        return (_b = (_a = this.find(player, rival)) === null || _a === void 0 ? void 0 : _a.points()) !== null && _b !== void 0 ? _b : 0;
    }
    /** `player`'s with `rival`, made the first time it is asked for: only to add to, as one made is saved. */
    between(player, rival) {
        const existing = this.find(player, rival);
        if (existing !== undefined) {
            return existing;
        }
        const weariness = new WarWeariness(player, rival);
        this.register(weariness);
        return weariness;
    }
    /** Nobody is weary of a war with somebody who's out of the game, nor are they of any. */
    forget(player) {
        this.unregister(...this.filter((weariness) => weariness.player() === player || weariness.rival() === player));
    }
    find(player, rival) {
        return this.getByPlayer(player).find((weariness) => weariness.rival() === rival);
    }
}
exports.WarWearinessRegistry = WarWearinessRegistry;
exports.default = WarWeariness;
//# sourceMappingURL=WarWeariness.js.map