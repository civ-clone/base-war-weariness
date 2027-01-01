import DataObject from '@civ-clone/core-data-object/DataObject';
import EntityRegistry from '@civ-clone/core-registry/EntityRegistry';
import Player from '@civ-clone/core-player/Player';

/** How weary `player`'s people are of war with `rival`, in points: fewer than none while they're rallied to it. */
export class WarWeariness extends DataObject {
  private _player: Player;
  private _points: number = 0;
  private _rival: Player;

  constructor(player: Player, rival: Player) {
    super();

    this._player = player;
    this._rival = rival;

    this.addKey('player', 'points', 'rival');
  }

  add(points: number): void {
    this._points += points;
  }

  player(): Player {
    return this._player;
  }

  points(): number {
    return this._points;
  }

  rival(): Player {
    return this._rival;
  }

  set(points: number): void {
    this._points = points;
  }
}

export class WarWearinessRegistry extends EntityRegistry<WarWeariness> {
  private _byPlayer = this.index(
    (weariness: WarWeariness): Player => weariness.player()
  );

  constructor() {
    super(WarWeariness);
  }

  getByPlayer(player: Player): WarWeariness[] {
    return [...this._byPlayer.get(player)];
  }

  /** How weary `player`'s people are of war with `rival`: none, if nothing has wearied them. */
  pointsOf(player: Player, rival: Player): number {
    return this.find(player, rival)?.points() ?? 0;
  }

  /** `player`'s with `rival`, made the first time it is asked for: only to add to, as one made is saved. */
  between(player: Player, rival: Player): WarWeariness {
    const existing = this.find(player, rival);

    if (existing !== undefined) {
      return existing;
    }

    const weariness = new WarWeariness(player, rival);

    this.register(weariness);

    return weariness;
  }

  /** Nobody is weary of a war with somebody who's out of the game, nor are they of any. */
  forget(player: Player): void {
    this.unregister(
      ...this.filter(
        (weariness) =>
          weariness.player() === player || weariness.rival() === player
      )
    );
  }

  private find(player: Player, rival: Player): WarWeariness | undefined {
    return this.getByPlayer(player).find(
      (weariness) => weariness.rival() === rival
    );
  }
}

export default WarWeariness;
