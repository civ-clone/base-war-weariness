import DataObject from '@civ-clone/core-data-object/DataObject';
import EntityRegistry from '@civ-clone/core-registry/EntityRegistry';
import Player from '@civ-clone/core-player/Player';
/** How weary `player`'s people are of war with `rival`, in points: fewer than none while they're rallied to it. */
export declare class WarWeariness extends DataObject {
  private _player;
  private _points;
  private _rival;
  constructor(player: Player, rival: Player);
  add(points: number): void;
  player(): Player;
  points(): number;
  rival(): Player;
  set(points: number): void;
}
export declare class WarWearinessRegistry extends EntityRegistry<WarWeariness> {
  private _byPlayer;
  constructor();
  getByPlayer(player: Player): WarWeariness[];
  /** How weary `player`'s people are of war with `rival`: none, if nothing has wearied them. */
  pointsOf(player: Player, rival: Player): number;
  /** `player`'s with `rival`, made the first time it is asked for: only to add to, as one made is saved. */
  between(player: Player, rival: Player): WarWeariness;
  /** Nobody is weary of a war with somebody who's out of the game, nor are they of any. */
  forget(player: Player): void;
  private find;
}
export default WarWeariness;
