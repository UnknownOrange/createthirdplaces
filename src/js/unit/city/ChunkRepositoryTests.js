import {
  assertEquals,
  assertResult,
  assertTrue,
  createMock,
  observeCalls,
  TestRunner,
} from "/test/lib/TestRunner.js";

import { createRotatedRectConfig } from "/city/render/lib/PolygonDisplayConfig.js";
import { createChunkRepository } from "/city/data/state/ChunkRepository.js";
import { ChunkFactory } from "/city/data/state/Chunk.js";
import { ChunkGrid } from "/city/data/state/ChunkGrid.js";

import { CELL_SIZE, DISPLAY_HEIGHT, DISPLAY_WIDTH } from "/city/Config.js";

class FakeChunkGrid {
  getCollisionData() {}

  updateCollisionMap() {}
}

export class ChunkRepositoryTests {
  #chunkFactory;
  #chunkRepository;

  #fakeChunkGrid;
  #testUpdater;

  constructor() {
    this.#chunkFactory = new ChunkFactory();
  }

  beforeEach() {
    this.#fakeChunkGrid = new ChunkGrid({
      cellSize: CELL_SIZE,
      chunkFactory: this.#chunkFactory,
      displayHeight: DISPLAY_HEIGHT,
      displayWidth: DISPLAY_WIDTH,
    });

    this.#chunkRepository = createChunkRepository(this.#fakeChunkGrid);
  }

  getName() {
    return "chunk-repository-tests";
  }

  testHasCollision_twoChunksWithCollision() {
    this.#fakeChunkGrid.getCollisionData = () => {
      return [
        {
          canMove: false,
          hasCollision: true,
        },
        {
          canMove: false,
          hasCollision: true,
        },
      ];
    };

    const collisionData = this.#chunkRepository.getCollisionData({});

    assertTrue(!collisionData.canMove);
    assertTrue(collisionData.hasCollision);
  }

  testNoCollision_twoChunks() {
    this.#fakeChunkGrid.getCollisionData = () => {
      return [
        {
          canMove: true,
          hasCollision: false,
        },
        {
          canMove: true,
          hasCollision: false,
        },
      ];
    };

    const collisionData = this.#chunkRepository.getCollisionData({});

    assertTrue(collisionData.canMove, "Cannot move");
    assertTrue(!collisionData.hasCollision, "Has collision");
  }

  testHasCollision_collisionInOneChunk() {
    this.#fakeChunkGrid.getCollisionData = () => {
      return [
        {
          canMove: false,
          hasCollision: true,
        },
        {
          canMove: true,
          hasCollision: false,
        },
      ];
    };

    const collisionData = this.#chunkRepository.getCollisionData({});

    assertTrue(!collisionData.canMove);
    assertTrue(collisionData.hasCollision);
  }

  testCanMove_collisionInBothChunksIsDisabled() {
    this.#fakeChunkGrid.getCollisionData = () => {
      return [
        {
          canMove: true,
          hasCollision: true,
        },
        {
          canMove: true,
          hasCollision: true,
        },
      ];
    };

    const collisionData = this.#chunkRepository.getCollisionData({});

    assertTrue(collisionData.canMove, "Cannot move");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testCanMove_bridgeCollision_disablesWaterCollision() {
    this.#chunkRepository.disableCollisionsForEntityType({
      disablingType: "bridge",
      typeToDisable: "water",
    });

    const passable = new Set();
    passable.add("water");
    passable.add("bridge");

    const impassable = new Set();
    impassable.add("water");

    this.#fakeChunkGrid.getCollisionData = () => {
      return [
        {
          canMove: true,
          hasCollision: true,
          passableTypes: passable,
        },
        {
          canMove: false,
          hasCollision: true,
          impassableTypes: impassable,
        },
      ];
    };

    const collisionData = this.#chunkRepository.getCollisionData({});

    assertTrue(collisionData.canMove, "Cannot move");
    assertTrue(collisionData.hasCollision, "No collision");
  }

	testCanMove_acceleration_path(){

    this.#fakeChunkGrid.getCollisionData = () => {
      return [
        {
					accelerationVector: {
						accelX:20,
						accelY: -10
					},
          canMove: true,
          hasCollision: false,
        },
        {
					accelerationVector: {
						accelX: -5,
						accelY: 30
					},	
          canMove: true,
          hasCollision: false,
        },
      ];
    };

    const collisionData = this.#chunkRepository.getCollisionData({});

    assertTrue(collisionData.canMove, "Cannot move");
    assertTrue(!collisionData.hasCollision, "Has collision");

		const acceleration = collisionData.accelerationVector;
		const accelX = acceleration.accelX;
		const accelY = acceleration.accelY;
		assertEquals(accelX,15,`Incorrect accelX: ${accelX}`);
		assertEquals(accelY,20,`Incorrect accelY: ${accelY}`);

	}

	//TODO:
}
