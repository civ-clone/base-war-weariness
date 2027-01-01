# base-war-weariness

How weary each player's people are of each war, for a rule set that has them tire of it.

- `WarWeariness`: one player's people's weariness of war with one rival, in the rule set's own points.
- `WarWearinessRegistry`: all of them. `pointsOf(player, rival)` is how many there are, `between(player, rival)` the
  record, made the first time it's asked for, `getByPlayer(player)` a player's, and `forget(player)` is for when they're out
  of the game.

What wearies people, how it wears off and what comes of it is the rule set's, and so is where it's kept, so that a saved
game has it:

```ts
import WarWeariness, {
  WarWearinessRegistry,
} from '@civ-clone/base-war-weariness/WarWeariness';
import { defineExtension } from '@civ-clone/core-game/Extension';

export const warWeariness = defineExtension('my-rules:war-weariness', {
  create: () => new WarWearinessRegistry(),
  disposition: 'state',
});

game.classes.register(WarWeariness);
game.extension(warWeariness).between(player, rival).add(3);
```
