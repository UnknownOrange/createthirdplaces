import {
  assertEquals,
  assertResult,
  assertTrue,
  createMock,
  observeCalls,
  TestRunner,
} from "/test/lib/TestRunner.js";

import { createRotatedRectConfig } from "/render/lib/PolygonDisplayConfig.js";
import { createChunkRepository } from "/data/state/ChunkRepository.js";
import { ChunkFactory } from "/data/state/Chunk.js";
import { ChunkGrid } from "/data/state/ChunkGrid.js";

import { CELL_SIZE, DISPLAY_HEIGHT, DISPLAY_WIDTH } from "../Config.js";

const BRIDGE_POINTS_1 = [
  {
    xPos: 10,
    yPos: 240,
  },
  {
    xPos: 500,
    yPos: 240,
  },
  {
    xPos: 500,
    yPos: 260,
  },
  {
    xPos: 10,
    yPos: 260,
  },
];

const RIVER_POINTS = [
  {
    xPos: 10,
    yPos: 10,
  },
  {
    xPos: 500,
    yPos: 10,
  },
  {
    xPos: 500,
    yPos: 500,
  },
  {
    xPos: 10,
    yPos: 500,
  },
];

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
      console.log("Hi");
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
}
