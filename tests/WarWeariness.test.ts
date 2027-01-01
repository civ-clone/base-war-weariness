import WarWeariness, { WarWearinessRegistry } from '../WarWeariness';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import { defineExtension } from '@civ-clone/core-game/Extension';
import { expect } from 'chai';
import { hydrate } from '@civ-clone/core-save-game/hydrate';
import { registerClasses } from '@civ-clone/core-save-game/registerClasses';
import { save } from '@civ-clone/core-save-game/save';

const slot = defineExtension('a-game:war-weariness', {
  create: () => new WarWearinessRegistry(),
  disposition: 'state',
});

describe('WarWeariness', (): void => {
  const setUp = () => {
    const game = new Game(),
      players = [0, 1, 2].map((): Player => {
        const player = new Player(game.rules);

        player.setCivilization(new Civilization());
        game.players.register(player);

        return player;
      });

    registerClasses(game);
    game.classes.register(Civilization, WarWeariness);

    return { game, players, weariness: game.extension(slot) };
  };

  it('should be of each war by itself, and each side’s own', (): void => {
    const {
      players: [one, two, three],
      weariness,
    } = setUp();

    weariness.between(one, two).add(5);
    weariness.between(one, two).add(2);
    weariness.between(one, three).set(-3);
    expect([
      weariness.pointsOf(one, two),
      weariness.pointsOf(one, three),
      weariness.pointsOf(two, one),
    ]).to.eql([7, -3, 0]);
    expect(weariness.getByPlayer(one)).lengthOf(2);
    // Asking made nothing.
    expect(weariness.getByPlayer(two)).lengthOf(0);
  });

  it('should be forgotten with whoever it was of, on both sides', (): void => {
    const {
      players: [one, two, three],
      weariness,
    } = setUp();

    weariness.between(one, two).add(1);
    weariness.between(two, one).add(1);
    weariness.between(one, three).add(1);
    weariness.forget(two);
    expect(weariness.entries()).lengthOf(1);
    expect(weariness.pointsOf(one, three)).to.equal(1);
  });

  it('should be kept in a saved game', (): void => {
    const { game, players, weariness } = setUp(),
      { game: loaded } = setUp();

    weariness.between(players[0], players[1]).add(4);
    [game, loaded].forEach((each) =>
      each.engine.registerPlugins({ 'a-game': '0.1.0' } as any)
    );
    loaded.players.unregister(...loaded.players.entries());
    hydrate(JSON.parse(JSON.stringify(save(game))), loaded);

    const [one, two] = loaded.players.entries();

    expect(loaded.extension(slot).pointsOf(one, two)).to.equal(4);
  });
});
