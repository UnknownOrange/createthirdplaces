import {
  assertEquals,
	assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "/test/lib/TestRunner.js";

import { createRotatedRectConfig } from "/render/lib/PolygonDisplayConfig.js";

import { Chunk } from "/data/state/Chunk.js";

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

export class ChunkTests {
  #testUpdater;

  #chunk;
  constructor() {}

  beforeEach() {
    this.#chunk = new Chunk();
  }

  getName() {
    return "chunk-tests";
  }

  testTwoCircularEntities_sameLocationMove_hasCollision_noCurrentLocation() {
    this.#chunk.addEntity(1, {
      radius: 5,
      xPos: 20,
      yPos: 20,
    });

    this.#chunk.addEntity(2, {
      radius: 5,
      xPos: 30,
      yPos: 30,
    });

    const collisionData = this.#chunk.getCollisionData({
			disabledCollisions: new Map(),
      id: 2,
      radius: 5,
      xPos: 20,
      yPos: 20,
    });

    assertTrue(!collisionData.canMove);
    assertTrue(collisionData.hasCollision);
  }

	testRepelVector_sameLocationCollision_towardsOldLocation() {
    
		this.#chunk.addEntity(1, {
      radius: 5,
      xPos: 20,
      yPos: 20,
    });

    this.#chunk.addEntity(2, {
      radius: 5,
      xPos: 30,
      yPos: 30,
    });

    const collisionData = this.#chunk.getCollisionData({
			entityLocData:{xPos:30,yPos:30}, 
			disabledCollisions: new Map(),
      id: 2,
      radius: 5,
      xPos: 20,
      yPos: 20,
    });

		const repelVector = collisionData.repelVector;

		assertObjectHasFields(
			repelVector,
			["repelForceX","repelForceY"]
		)

		const {repelForceX, repelForceY} = repelVector;

		assertEquals(repelForceX, repelForceY,`Invalid repel force${repelForceX}:${repelForceY}`);

		assertTrue(repelForceX > 0,`Incorrect repel force ${repelForceX}`);
		assertTrue(repelForceY > 0,`Incorrect repel force ${repelForceY}`);

  }

	//TODO: Add other tests for repel vector.	

  testEntityInsideRegularBridge_doesNotTouchEdge_noRiverCollision() {
    this.#chunk.addEntity(1, {
      points: RIVER_POINTS,
      xPos: 255,
      yPos: 255,
      entityType: "water",
    });

    this.#chunk.addEntity(2, {
      points: BRIDGE_POINTS_1,
      xPos: 250,
      yPos: 250,
      entityType: "bridge",
    });

    const disabled = new Map();
    disabled.set("bridge", ["water"]);

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 3,
      radius: 5,
      xPos: 246,
      yPos: 246,
    });

    assertTrue(collisionData.canMove, "Can move is true");
    assertTrue(collisionData.hasCollision, "Collision");
  }

  testEntityInsideRegularBridge_touchEdge_hasRiverCollision() {
    this.#chunk.addEntity(1, {
      points: RIVER_POINTS,
      xPos: 255,
      yPos: 255,
      entityType: "water",
    });

    this.#chunk.addEntity(2, {
      points: BRIDGE_POINTS_1,
      xPos: 250,
      yPos: 250,
      entityType: "bridge",
    });

    const disabled = new Map();
    disabled.set("bridge", ["water"]);

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 3,
      radius: 5,
      xPos: 245,
      yPos: 245,
    });

    assertTrue(!collisionData.canMove, "Can move is true");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testEntityPartiallyOffBridgeEdge_hasRiverCollision() {
    this.#chunk.addEntity(1, {
      points: RIVER_POINTS,
      entityType: "water",
    });

    this.#chunk.addEntity(2, {
      points: BRIDGE_POINTS_1,
      xPos: 250,
      yPos: 250,
      entityType: "bridge",
    });

    const disabled = new Map();
    disabled.set("bridge", ["water"]);

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 3,
      radius: 5,
      xPos: 241,
      yPos: 241,
    });

    assertTrue(!collisionData.canMove, "Can move is true");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testEntity_onBridge_andBridgeIsDisablingType_noOtherEntities_canMove() {
    this.#chunk.addEntity(1, {
      points: BRIDGE_POINTS_1,
      entityType: "bridge",
    });
    const disabled = new Map();
    disabled.set("bridge", []);

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 2,
      radius: 5,
      xPos: 241,
      yPos: 241,
    });

    assertTrue(collisionData.canMove, "Can move is false");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testEntityNearBridgeEdge_bridgeHasFortyFiveDegreeRotation() {
    const disabled = new Map();
    disabled.set("bridge", ["water"]);

    const bridgePoints = createRotatedRectConfig({
      angle: Math.PI / 6,
      length: 100,
      width: 10,
      centerX: 250,
      centerY: 250,
    }).points;

    this.#chunk.addEntity(1, {
      points: bridgePoints,
      entityType: "bridge",
    });

    this.#chunk.addEntity(2, {
      points: RIVER_POINTS,
      entityType: "water",
    });

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 3,
      radius: 5,
      xPos: 252, //250+floor(1/sin(30)*5-5
      yPos: 250,
    });

    assertTrue(collisionData.canMove, "Can move is false");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testEntityNearBridgeEdge_bridgeHasSixtyDegreeRotation() {
    const disabled = new Map();
    disabled.set("bridge", ["water"]);

    const bridgePoints = createRotatedRectConfig({
      angle: Math.PI / 3,
      length: 100,
      width: 10,
      centerX: 250,
      centerY: 250,
    }).points;

    this.#chunk.addEntity(1, {
      points: bridgePoints,
      entityType: "bridge",
    });

    this.#chunk.addEntity(2, {
      points: RIVER_POINTS,
      entityType: "water",
    });

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 3,
      radius: 5,
      xPos: 250, //250+floor(1/sin(60)*5-5
      yPos: 250,
    });

    assertTrue(collisionData.canMove, "Can move is false");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testEntityNearBridgeEdge_bridgeHasOneThirtyFiveDegreeRotation() {
    const disabled = new Map();
    disabled.set("bridge", ["water"]);

    const bridgePoints = createRotatedRectConfig({
      angle: (4 * Math.PI) / 6,
      length: 100,
      width: 10,
      centerX: 250,
      centerY: 250,
    }).points;

    this.#chunk.addEntity(1, {
      points: bridgePoints,
      entityType: "bridge",
    });

    this.#chunk.addEntity(2, {
      points: RIVER_POINTS,
      entityType: "water",
    });

    const collisionData = this.#chunk.getCollisionData({
      disabledCollisions: disabled,
      id: 3,
      radius: 5,
      xPos: 251, //250+floor(1/sin(45)*5-5
      yPos: 250,
    });

    assertTrue(collisionData.canMove, "Can move is false");
    assertTrue(collisionData.hasCollision, "No collision");
  }

  testGetCollisions_onlyForOneEntityType(){

  }

  testWalkingPathCollision_movementIsFaster(){

  }

  testEntityIsAwayFromWalkingPath_movementIsFaster(){

  }
}
